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
import com.library.models.Book;

@WebServlet("/api/books")
public class BookServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;

    private static final String[] PRESET_GRADIENTS = {
        "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        "linear-gradient(135deg, #13547a 0%, #80d0c7 100%)",
        "linear-gradient(135deg, #f83600 0%, #f9d423 100%)",
        "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
        "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
        "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)"
    };

    protected void doGet(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        PrintWriter out = response.getWriter();

        String id = request.getParameter("id");
        Connection conn = null;
        PreparedStatement ps = null;
        ResultSet rs = null;

        try {
            conn = DBConnection.getConnection();
            if (id != null && !id.trim().isEmpty()) {
                String sql = "SELECT * FROM LMS_BOOKS WHERE id = ?";
                ps = conn.prepareStatement(sql);
                ps.setString(1, id);
                rs = ps.executeQuery();
                if (rs.next()) {
                    Book book = mapRowToBook(rs);
                    out.print(book.toJson());
                } else {
                    response.setStatus(HttpServletResponse.SC_NOT_FOUND);
                    out.print("{\"error\":\"Book not found\"}");
                }
            } else {
                String sql = "SELECT * FROM LMS_BOOKS";
                ps = conn.prepareStatement(sql);
                rs = ps.executeQuery();
                List<Book> list = new ArrayList<>();
                while (rs.next()) {
                    list.add(mapRowToBook(rs));
                }
                
                StringBuilder sb = new StringBuilder("[");
                for (int i = 0; i < list.size(); i++) {
                    sb.append(list.get(i).toJson());
                    if (i < list.size() - 1) sb.append(",");
                }
                sb.append("]");
                out.print(sb.toString());
            }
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
        if (action == null) {
            action = "add";
        }

        Connection conn = null;
        PreparedStatement ps = null;

        try {
            conn = DBConnection.getConnection();

            if ("add".equalsIgnoreCase(action)) {
                String title = request.getParameter("title");
                String author = request.getParameter("author");
                String genre = request.getParameter("genre");
                String isbn = request.getParameter("isbn");
                int year = Integer.parseInt(request.getParameter("year"));
                int totalCopies = Integer.parseInt(request.getParameter("totalCopies"));
                
                String id = "b_" + System.currentTimeMillis();
                String gradient = PRESET_GRADIENTS[(int)(Math.random() * PRESET_GRADIENTS.length)];

                String sql = "INSERT INTO LMS_BOOKS (id, title, author, genre, isbn, pub_year, total_copies, available_copies, cover_gradient) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
                ps = conn.prepareStatement(sql);
                ps.setString(1, id);
                ps.setString(2, title);
                ps.setString(3, author);
                ps.setString(4, genre);
                ps.setString(5, isbn);
                ps.setInt(6, year);
                ps.setInt(7, totalCopies);
                ps.setInt(8, totalCopies);
                ps.setString(9, gradient);
                ps.executeUpdate();

                out.print("{\"success\":true,\"message\":\"Book added successfully\",\"id\":\"" + id + "\"}");

            } else if ("update".equalsIgnoreCase(action)) {
                String id = request.getParameter("id");
                String title = request.getParameter("title");
                String author = request.getParameter("author");
                String genre = request.getParameter("genre");
                String isbn = request.getParameter("isbn");
                int year = Integer.parseInt(request.getParameter("year"));
                int totalCopies = Integer.parseInt(request.getParameter("totalCopies"));

                int currentTotal = 0;
                int currentAvailable = 0;
                PreparedStatement psCheck = conn.prepareStatement("SELECT total_copies, available_copies FROM LMS_BOOKS WHERE id = ?");
                psCheck.setString(1, id);
                ResultSet rsCheck = psCheck.executeQuery();
                if (rsCheck.next()) {
                    currentTotal = rsCheck.getInt("total_copies");
                    currentAvailable = rsCheck.getInt("available_copies");
                }
                rsCheck.close();
                psCheck.close();

                int diff = totalCopies - currentTotal;
                int newAvailable = Math.max(0, currentAvailable + diff);

                String sql = "UPDATE LMS_BOOKS SET title = ?, author = ?, genre = ?, isbn = ?, pub_year = ?, total_copies = ?, available_copies = ? WHERE id = ?";
                ps = conn.prepareStatement(sql);
                ps.setString(1, title);
                ps.setString(2, author);
                ps.setString(3, genre);
                ps.setString(4, isbn);
                ps.setInt(5, year);
                ps.setInt(6, totalCopies);
                ps.setInt(7, newAvailable);
                ps.setString(8, id);
                ps.executeUpdate();

                out.print("{\"success\":true,\"message\":\"Book updated successfully\"}");

            } else if ("delete".equalsIgnoreCase(action)) {
                String id = request.getParameter("id");
                String sql = "DELETE FROM LMS_BOOKS WHERE id = ?";
                ps = conn.prepareStatement(sql);
                ps.setString(1, id);
                ps.executeUpdate();

                out.print("{\"success\":true,\"message\":\"Book deleted successfully\"}");
            } else {
                response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
                out.print("{\"error\":\"Unsupported action\"}");
            }

        } catch (SQLException e) {
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            out.print("{\"error\":\"Database error: " + e.getMessage() + "\"}");
            e.printStackTrace();
        } finally {
            closeResources(conn, ps, null);
        }
    }

    private Book mapRowToBook(ResultSet rs) throws SQLException {
        return new Book(
            rs.getString("id"),
            rs.getString("title"),
            rs.getString("author"),
            rs.getString("genre"),
            rs.getString("isbn"),
            rs.getInt("pub_year"),
            rs.getInt("total_copies"),
            rs.getInt("available_copies"),
            rs.getString("cover_gradient")
        );
    }

    private void closeResources(Connection conn, PreparedStatement ps, ResultSet rs) {
        try { if (rs != null) rs.close(); } catch (SQLException e) {}
        try { if (ps != null) ps.close(); } catch (SQLException e) {}
        try { if (conn != null) conn.close(); } catch (SQLException e) {}
    }
}
