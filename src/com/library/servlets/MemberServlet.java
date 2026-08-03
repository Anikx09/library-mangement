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
import com.library.models.Member;

@WebServlet("/api/members")
public class MemberServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;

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
                String sql = "SELECT * FROM LMS_MEMBERS WHERE id = ?";
                ps = conn.prepareStatement(sql);
                ps.setString(1, id);
                rs = ps.executeQuery();
                if (rs.next()) {
                    Member member = mapRowToMember(rs);
                    out.print(member.toJson());
                } else {
                    response.setStatus(HttpServletResponse.SC_NOT_FOUND);
                    out.print("{\"error\":\"Member not found\"}");
                }
            } else {
                String sql = "SELECT * FROM LMS_MEMBERS";
                ps = conn.prepareStatement(sql);
                rs = ps.executeQuery();
                List<Member> list = new ArrayList<>();
                while (rs.next()) {
                    list.add(mapRowToMember(rs));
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
                String name = request.getParameter("name");
                String email = request.getParameter("email");
                String phone = request.getParameter("phone");
                String id = "m_" + System.currentTimeMillis();

                String sql = "INSERT INTO LMS_MEMBERS (id, name, email, phone, join_date, status) VALUES (?, ?, ?, ?, CURRENT_DATE, 'Active')";
                ps = conn.prepareStatement(sql);
                ps.setString(1, id);
                ps.setString(2, name);
                ps.setString(3, email);
                ps.setString(4, phone);
                ps.executeUpdate();

                out.print("{\"success\":true,\"message\":\"Member registered successfully\",\"id\":\"" + id + "\"}");

            } else if ("update".equalsIgnoreCase(action)) {
                String id = request.getParameter("id");
                String name = request.getParameter("name");
                String email = request.getParameter("email");
                String phone = request.getParameter("phone");
                String status = request.getParameter("status");

                String sql = "UPDATE LMS_MEMBERS SET name = ?, email = ?, phone = ?, status = ? WHERE id = ?";
                ps = conn.prepareStatement(sql);
                ps.setString(1, name);
                ps.setString(2, email);
                ps.setString(3, phone);
                ps.setString(4, status);
                ps.setString(5, id);
                ps.executeUpdate();

                out.print("{\"success\":true,\"message\":\"Member updated successfully\"}");

            } else if ("delete".equalsIgnoreCase(action)) {
                String id = request.getParameter("id");
                String sql = "DELETE FROM LMS_MEMBERS WHERE id = ?";
                ps = conn.prepareStatement(sql);
                ps.setString(1, id);
                ps.executeUpdate();

                out.print("{\"success\":true,\"message\":\"Member deleted successfully\"}");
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

    private Member mapRowToMember(ResultSet rs) throws SQLException {
        return new Member(
            rs.getString("id"),
            rs.getString("name"),
            rs.getString("email"),
            rs.getString("phone"),
            rs.getDate("join_date").toString(),
            rs.getString("status")
        );
    }

    private void closeResources(Connection conn, PreparedStatement ps, ResultSet rs) {
        try { if (rs != null) rs.close(); } catch (SQLException e) {}
        try { if (ps != null) ps.close(); } catch (SQLException e) {}
        try { if (conn != null) conn.close(); } catch (SQLException e) {}
    }
}
