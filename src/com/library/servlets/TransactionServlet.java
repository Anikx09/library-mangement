package com.library.servlets;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import com.library.db.DBConnection;
import com.library.models.Transaction;

@WebServlet("/api/transactions")
public class TransactionServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;

    protected void doGet(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        PrintWriter out = response.getWriter();

        Connection conn = null;
        PreparedStatement ps = null;
        ResultSet rs = null;

        try {
            conn = DBConnection.getConnection();
            
            // First, trigger an update to calculate overdue fines dynamically
            updateOverdueFines(conn);

            // Fetch transactions joined with book and member tables to get title and name
            String sql = "SELECT t.id, t.book_id, b.title AS book_title, t.member_id, m.name AS member_name, " +
                         "t.borrow_date, t.due_date, t.return_date, t.fine_amount, t.status " +
                         "FROM LMS_TRANSACTIONS t " +
                         "JOIN LMS_BOOKS b ON t.book_id = b.id " +
                         "JOIN LMS_MEMBERS m ON t.member_id = m.id " +
                         "ORDER BY t.status DESC, t.borrow_date DESC";
            
            ps = conn.prepareStatement(sql);
            rs = ps.executeQuery();
            List<Transaction> list = new ArrayList<>();
            while (rs.next()) {
                list.add(new Transaction(
                    rs.getString("id"),
                    rs.getString("book_id"),
                    rs.getString("book_title"),
                    rs.getString("member_id"),
                    rs.getString("member_name"),
                    rs.getString("borrow_date"),
                    rs.getString("due_date"),
                    rs.getString("return_date"),
                    rs.getDouble("fine_amount"),
                    rs.getString("status")
                ));
            }

            StringBuilder sb = new StringBuilder("[");
            for (int i = 0; i < list.size(); i++) {
                sb.append(list.get(i).toJson());
                if (i < list.size() - 1) sb.append(",");
            }
            sb.append("]");
            out.print(sb.toString());

        } catch (SQLException e) {
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            out.print("{\"error\":\"Database error: " + e.getMessage() + "\"}");
            e.printStackTrace();
        } finally {
            closeResources(conn, ps, rs);
        }
    }

    protected void doPost(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        PrintWriter out = response.getWriter();

        String action = request.getParameter("action");
        Connection conn = null;
        PreparedStatement ps = null;

        try {
            conn = DBConnection.getConnection();
            conn.setAutoCommit(false); // Transactions are atomic

            if ("borrow".equalsIgnoreCase(action)) {
                String bookId = request.getParameter("bookId");
                String memberId = request.getParameter("memberId");
                int dueDays = Integer.parseInt(request.getParameter("dueDays"));

                // 1. Verify Member Status
                PreparedStatement psMem = conn.prepareStatement("SELECT status FROM LMS_MEMBERS WHERE id = ?");
                psMem.setString(1, memberId);
                ResultSet rsMem = psMem.executeQuery();
                if (!rsMem.next()) {
                    throw new SQLException("Member not found");
                }
                String memberStatus = rsMem.getString("status");
                rsMem.close();
                psMem.close();

                if (!"Active".equalsIgnoreCase(memberStatus)) {
                    throw new SQLException("Member account is suspended");
                }

                // 2. Verify Book Copies
                PreparedStatement psBook = conn.prepareStatement("SELECT available_copies FROM LMS_BOOKS WHERE id = ?");
                psBook.setString(1, bookId);
                ResultSet rsBook = psBook.executeQuery();
                if (!rsBook.next()) {
                    throw new SQLException("Book not found");
                }
                int availableCopies = rsBook.getInt("available_copies");
                rsBook.close();
                psBook.close();

                if (availableCopies <= 0) {
                    throw new SQLException("No copies available for borrowing");
                }

                // 3. Verify not already borrowed
                PreparedStatement psTxCheck = conn.prepareStatement(
                    "SELECT COUNT(*) AS count FROM LMS_TRANSACTIONS WHERE book_id = ? AND member_id = ? AND status = 'Borrowed'"
                );
                psTxCheck.setString(1, bookId);
                psTxCheck.setString(2, memberId);
                ResultSet rsTxCheck = psTxCheck.executeQuery();
                rsTxCheck.next();
                int currentBorrows = rsTxCheck.getInt("count");
                rsTxCheck.close();
                psTxCheck.close();

                if (currentBorrows > 0) {
                    throw new SQLException("Member has already borrowed a copy of this book");
                }

                // 4. Record Checkout
                String txId = "t_" + System.currentTimeMillis();
                String insertSql = "INSERT INTO LMS_TRANSACTIONS (id, book_id, member_id, borrow_date, due_date, return_date, fine_amount, status) " +
                                   "VALUES (?, ?, ?, CURRENT_DATE, DATE_ADD(CURRENT_DATE, INTERVAL ? DAY), NULL, 0, 'Borrowed')";
                ps = conn.prepareStatement(insertSql);
                ps.setString(1, txId);
                ps.setString(2, bookId);
                ps.setString(3, memberId);
                ps.setInt(4, dueDays);
                ps.executeUpdate();
                ps.close();

                // 5. Decrement Book copies
                PreparedStatement psDec = conn.prepareStatement("UPDATE LMS_BOOKS SET available_copies = available_copies - 1 WHERE id = ?");
                psDec.setString(1, bookId);
                psDec.executeUpdate();
                psDec.close();

                conn.commit();
                out.print("{\"success\":true,\"message\":\"Book issued successfully\",\"id\":\"" + txId + "\"}");

            } else if ("return".equalsIgnoreCase(action)) {
                String txId = request.getParameter("id");

                // Get details of transaction to compute final fine and update book copy
                String selectSql = "SELECT book_id, due_date, status FROM LMS_TRANSACTIONS WHERE id = ?";
                PreparedStatement psSel = conn.prepareStatement(selectSql);
                psSel.setString(1, txId);
                ResultSet rsSel = psSel.executeQuery();
                if (!rsSel.next()) {
                    throw new SQLException("Transaction not found");
                }
                String bookId = rsSel.getString("book_id");
                java.sql.Date dueDate = rsSel.getDate("due_date");
                String status = rsSel.getString("status");
                rsSel.close();
                psSel.close();

                if ("Returned".equalsIgnoreCase(status)) {
                    throw new SQLException("Book already returned");
                }

                // Calculate final fine
                double fine = 0.0;
                long diff = System.currentTimeMillis() - dueDate.getTime();
                if (diff > 0) {
                    long diffDays = diff / (1000 * 60 * 60 * 24);
                    fine = diffDays * 0.50;
                }

                // 1. Update Transaction
                String returnSql = "UPDATE LMS_TRANSACTIONS SET return_date = CURRENT_DATE, fine_amount = ?, status = 'Returned' WHERE id = ?";
                ps = conn.prepareStatement(returnSql);
                ps.setDouble(1, fine);
                ps.setString(2, txId);
                ps.executeUpdate();
                ps.close();

                // 2. Increment Book copies
                PreparedStatement psInc = conn.prepareStatement(
                    "UPDATE LMS_BOOKS SET available_copies = LEAST(total_copies, available_copies + 1) WHERE id = ?"
                );
                psInc.setString(1, bookId);
                psInc.executeUpdate();
                psInc.close();

                conn.commit();
                out.print("{\"success\":true,\"message\":\"Book returned successfully\",\"fineAmount\":" + fine + "}");

            } else {
                response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
                out.print("{\"error\":\"Unsupported action\"}");
            }

        } catch (SQLException e) {
            if (conn != null) {
                try { conn.rollback(); } catch (SQLException ex) {}
            }
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            out.print("{\"error\":\"Transaction failed: " + e.getMessage() + "\"}");
            e.printStackTrace();
        } finally {
            if (conn != null) {
                try { conn.setAutoCommit(true); } catch (SQLException e) {}
            }
            closeResources(conn, ps, null);
        }
    }

    private void updateOverdueFines(Connection conn) throws SQLException {
        // MySQL dynamic updates: fine = DATEDIFF(CURRENT_DATE, due_date) * 0.50
        String updateSql = "UPDATE LMS_TRANSACTIONS SET fine_amount = DATEDIFF(CURRENT_DATE, due_date) * 0.50 " +
                           "WHERE status = 'Borrowed' AND due_date < CURRENT_DATE";
        PreparedStatement psUpd = conn.prepareStatement(updateSql);
        psUpd.executeUpdate();
        psUpd.close();
    }

    private void closeResources(Connection conn, PreparedStatement ps, ResultSet rs) {
        try { if (rs != null) rs.close(); } catch (SQLException e) {}
        try { if (ps != null) ps.close(); } catch (SQLException e) {}
        try { if (conn != null) conn.close(); } catch (SQLException e) {}
    }
}
