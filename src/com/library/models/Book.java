package com.library.models;

public class Book {
    private String id;
    private String title;
    private String author;
    private String genre;
    private String isbn;
    private int year;
    private int totalCopies;
    private int availableCopies;
    private String coverGradient;

    public Book() {}

    public Book(String id, String title, String author, String genre, String isbn, int year, int totalCopies, int availableCopies, String coverGradient) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.genre = genre;
        this.isbn = isbn;
        this.year = year;
        this.totalCopies = totalCopies;
        this.availableCopies = availableCopies;
        this.coverGradient = coverGradient;
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getAuthor() { return author; }
    public void setAuthor(String author) { this.author = author; }
    public String getGenre() { return genre; }
    public void setGenre(String genre) { this.genre = genre; }
    public String getIsbn() { return isbn; }
    public void setIsbn(String isbn) { this.isbn = isbn; }
    public int getYear() { return year; }
    public void setYear(int year) { this.year = year; }
    public int getTotalCopies() { return totalCopies; }
    public void setTotalCopies(int totalCopies) { this.totalCopies = totalCopies; }
    public int getAvailableCopies() { return availableCopies; }
    public void setAvailableCopies(int availableCopies) { this.availableCopies = availableCopies; }
    public String getCoverGradient() { return coverGradient; }
    public void setCoverGradient(String coverGradient) { this.coverGradient = coverGradient; }

    // Helper to generate JSON string
    public String toJson() {
        return String.format(
            "{\"id\":\"%s\",\"title\":\"%s\",\"author\":\"%s\",\"genre\":\"%s\",\"isbn\":\"%s\",\"year\":\"%d\",\"totalCopies\":%d,\"availableCopies\":%d,\"coverGradient\":\"%s\"}",
            escapeJson(id), escapeJson(title), escapeJson(author), escapeJson(genre), escapeJson(isbn), year, totalCopies, availableCopies, escapeJson(coverGradient)
        );
    }

    private String escapeJson(String input) {
        if (input == null) return "";
        return input.replace("\"", "\\\"");
    }
}
