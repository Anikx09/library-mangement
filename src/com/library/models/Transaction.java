package com.library.models;

public class Transaction {
    private String id;
    private String bookId;
    private String bookTitle;
    private String memberId;
    private String memberName;
    private String borrowDate;
    private String dueDate;
    private String returnDate;
    private double fineAmount;
    private String status;

    public Transaction() {}

    public Transaction(String id, String bookId, String bookTitle, String memberId, String memberName, 
                       String borrowDate, String dueDate, String returnDate, double fineAmount, String status) {
        this.id = id;
        this.bookId = bookId;
        this.bookTitle = bookTitle;
        this.memberId = memberId;
        this.memberName = memberName;
        this.borrowDate = borrowDate;
        this.dueDate = dueDate;
        this.returnDate = returnDate;
        this.fineAmount = fineAmount;
        this.status = status;
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getBookId() { return bookId; }
    public void setBookId(String bookId) { this.bookId = bookId; }
    public String getBookTitle() { return bookTitle; }
    public void setBookTitle(String bookTitle) { this.bookTitle = bookTitle; }
    public String getMemberId() { return memberId; }
    public void setMemberId(String memberId) { this.memberId = memberId; }
    public String getMemberName() { return memberName; }
    public void setMemberName(String memberName) { this.memberName = memberName; }
    public String getBorrowDate() { return borrowDate; }
    public void setBorrowDate(String borrowDate) { this.borrowDate = borrowDate; }
    public String getDueDate() { return dueDate; }
    public void setDueDate(String dueDate) { this.dueDate = dueDate; }
    public String getReturnDate() { return returnDate; }
    public void setReturnDate(String returnDate) { this.returnDate = returnDate; }
    public double getFineAmount() { return fineAmount; }
    public void setFineAmount(double fineAmount) { this.fineAmount = fineAmount; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String toJson() {
        return String.format(
            "{\"id\":\"%s\",\"bookId\":\"%s\",\"bookTitle\":\"%s\",\"memberId\":\"%s\",\"memberName\":\"%s\",\"borrowDate\":\"%s\",\"dueDate\":\"%s\",\"returnDate\":%s,\"fineAmount\":%.2f,\"status\":\"%s\"}",
            escapeJson(id), escapeJson(bookId), escapeJson(bookTitle), escapeJson(memberId), escapeJson(memberName), 
            borrowDate, dueDate, (returnDate == null ? "null" : "\"" + returnDate + "\""), fineAmount, escapeJson(status)
        );
    }

    private String escapeJson(String input) {
        if (input == null) return "";
        return input.replace("\"", "\\\"");
    }
}
