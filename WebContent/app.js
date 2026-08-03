// --- Global API Service with robust error checking ---
const API = {
    async getBooks() {
        const res = await fetch('api/books');
        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.error || `HTTP ${res.status}: ${res.statusText}`);
        }
        const data = await res.json();
        if (data && data.error) throw new Error(data.error);
        return data;
    },
    async addBook(data) {
        const params = new URLSearchParams(data);
        const res = await fetch('api/books?action=add', { method: 'POST', body: params });
        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.error || `HTTP ${res.status}: ${res.statusText}`);
        }
        const json = await res.json();
        if (json && json.error) throw new Error(json.error);
        return json;
    },
    async updateBook(id, data) {
        const params = new URLSearchParams({ id, ...data });
        const res = await fetch('api/books?action=update', { method: 'POST', body: params });
        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.error || `HTTP ${res.status}: ${res.statusText}`);
        }
        const json = await res.json();
        if (json && json.error) throw new Error(json.error);
        return json;
    },
    async deleteBook(id) {
        const res = await fetch(`api/books?action=delete&id=${id}`, { method: 'POST' });
        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.error || `HTTP ${res.status}: ${res.statusText}`);
        }
        const json = await res.json();
        if (json && json.error) throw new Error(json.error);
        return json;
    },
    async getMembers() {
        const res = await fetch('api/members');
        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.error || `HTTP ${res.status}: ${res.statusText}`);
        }
        const data = await res.json();
        if (data && data.error) throw new Error(data.error);
        return data;
    },
    async addMember(data) {
        const params = new URLSearchParams(data);
        const res = await fetch('api/members?action=add', { method: 'POST', body: params });
        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.error || `HTTP ${res.status}: ${res.statusText}`);
        }
        const json = await res.json();
        if (json && json.error) throw new Error(json.error);
        return json;
    },
    async updateMember(id, data) {
        const params = new URLSearchParams({ id, ...data });
        const res = await fetch('api/members?action=update', { method: 'POST', body: params });
        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.error || `HTTP ${res.status}: ${res.statusText}`);
        }
        const json = await res.json();
        if (json && json.error) throw new Error(json.error);
        return json;
    },
    async deleteMember(id) {
        const res = await fetch(`api/members?action=delete&id=${id}`, { method: 'POST' });
        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.error || `HTTP ${res.status}: ${res.statusText}`);
        }
        const json = await res.json();
        if (json && json.error) throw new Error(json.error);
        return json;
    },
    async getTransactions() {
        const res = await fetch('api/transactions');
        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.error || `HTTP ${res.status}: ${res.statusText}`);
        }
        const data = await res.json();
        if (data && data.error) throw new Error(data.error);
        return data;
    },
    async borrowBook(bookId, memberId, dueDays) {
        const params = new URLSearchParams({ bookId, memberId, dueDays });
        const res = await fetch('api/transactions?action=borrow', { method: 'POST', body: params });
        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.error || `HTTP ${res.status}: ${res.statusText}`);
        }
        const json = await res.json();
        if (json && json.error) throw new Error(json.error);
        return json;
    },
    async returnBook(id) {
        const res = await fetch(`api/transactions?action=return&id=${id}`, { method: 'POST' });
        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.error || `HTTP ${res.status}: ${res.statusText}`);
        }
        const json = await res.json();
        if (json && json.error) throw new Error(json.error);
        return json;
    }
};

// --- Global UI State ---
const state = {
    currentView: 'dashboard',
    searchQuery: '',
    filters: {
        genre: 'All',
        status: 'All'
    }
};

// --- DOM Cache ---
const DOM = {
    // Navigation
    navItems: document.querySelectorAll('.nav-menu .nav-item'),
    sections: document.querySelectorAll('.view-section'),
    themeToggle: document.getElementById('theme-toggle'),
    themeText: document.getElementById('theme-text'),
    sunIcon: document.querySelector('.sun-icon'),
    moonIcon: document.querySelector('.moon-icon'),
    
    // Header Actions
    globalSearch: document.getElementById('global-search'),
    headerActionBtn: document.getElementById('header-action-btn'),
    headerActionLabel: document.getElementById('header-action-label'),

    // Dashboard
    statTotal: document.getElementById('stat-total-books'),
    statAvailable: document.getElementById('stat-available-books'),
    statBorrowed: document.getElementById('stat-borrowed-books'),
    statOverdue: document.getElementById('stat-overdue-books'),
    recentTable: document.getElementById('dashboard-recent-table-body'),
    borrowRateCircle: document.getElementById('dashboard-borrow-rate-circle'),
    borrowRateText: document.getElementById('dashboard-borrow-rate-text'),
    btnViewAllTxs: document.getElementById('btn-view-all-txs'),
    catTechPerc: document.getElementById('cat-tech-perc'),
    catTechBar: document.getElementById('cat-tech-bar'),
    catScifiPerc: document.getElementById('cat-scifi-perc'),
    catScifiBar: document.getElementById('cat-scifi-bar'),
    catOtherPerc: document.getElementById('cat-other-perc'),
    catOtherBar: document.getElementById('cat-other-bar'),

    // Books View
    booksGrid: document.getElementById('books-grid-container'),
    filterGenre: document.getElementById('filter-genre'),
    filterStatus: document.getElementById('filter-status'),
    btnAddBook: document.getElementById('btn-add-book'),

    // Members View
    membersTable: document.getElementById('members-table-body'),
    btnAddMember: document.getElementById('btn-add-member'),

    // Transactions View
    transactionsTable: document.getElementById('transactions-table-body'),
    btnQuickBorrow: document.getElementById('btn-quick-borrow'),

    // Modals
    modalBook: document.getElementById('modal-book'),
    modalBookTitle: document.getElementById('modal-book-title'),
    formBook: document.getElementById('form-book'),
    bookFormId: document.getElementById('book-form-id'),
    bookTitle: document.getElementById('book-title'),
    bookAuthor: document.getElementById('book-author'),
    bookGenre: document.getElementById('book-genre'),
    bookIsbn: document.getElementById('book-isbn'),
    bookYear: document.getElementById('book-year'),
    bookCopies: document.getElementById('book-copies'),
    btnCancelBook: document.getElementById('btn-cancel-book'),
    btnCloseBookModal: document.getElementById('btn-close-book-modal'),

    modalMember: document.getElementById('modal-member'),
    modalMemberTitle: document.getElementById('modal-member-title'),
    formMember: document.getElementById('form-member'),
    memberFormId: document.getElementById('member-form-id'),
    memberName: document.getElementById('member-name'),
    memberEmail: document.getElementById('member-email'),
    memberPhone: document.getElementById('member-phone'),
    memberStatus: document.getElementById('member-status'),
    memberStatusGroup: document.getElementById('member-status-group'),
    btnCancelMember: document.getElementById('btn-cancel-member'),
    btnCloseMemberModal: document.getElementById('btn-close-member-modal'),

    modalBorrow: document.getElementById('modal-borrow'),
    formBorrow: document.getElementById('form-borrow'),
    borrowMemberSelect: document.getElementById('borrow-member'),
    borrowBookSelect: document.getElementById('borrow-book'),
    borrowDueDays: document.getElementById('borrow-due-days'),
    btnCancelBorrow: document.getElementById('btn-cancel-borrow'),
    btnCloseBorrowModal: document.getElementById('btn-close-borrow-modal'),

    // Toast Container
    toastContainer: document.getElementById('toast-container')
};

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    setupEventListeners();
    navigateTo(state.currentView);
});

// --- Theme Management ---
function initTheme() {
    const currentTheme = localStorage.getItem('lms_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeUI(currentTheme);
}

// Update Theme UI Elements
function updateThemeUI(theme) {
    if (theme === 'light') {
        DOM.sunIcon.style.display = 'none';
        DOM.moonIcon.style.display = 'inline';
        DOM.themeText.textContent = 'Dark Mode';
    } else {
        DOM.sunIcon.style.display = 'inline';
        DOM.moonIcon.style.display = 'none';
        DOM.themeText.textContent = 'Light Mode';
    }
}

// Toggle light/dark
function toggleTheme() {
    const activeTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('lms_theme', newTheme);
    updateThemeUI(newTheme);
    showToast(`Switched to ${newTheme} mode`, 'success');
}

// --- Routing & Navigation ---
function navigateTo(viewName) {
    state.currentView = viewName;

    // Update active nav link
    DOM.navItems.forEach(item => {
        if (item.dataset.view === viewName) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Show current section, hide others
    DOM.sections.forEach(section => {
        if (section.id === `view-${viewName}`) {
            section.classList.add('active');
        } else {
            section.classList.remove('active');
        }
    });

    // Update Header Actions dynamically
    updateHeaderActions(viewName);

    // Refresh view data
    renderView(viewName);
    
    // Refresh Icons
    lucide.createIcons();
}

function updateHeaderActions(viewName) {
    DOM.headerActionBtn.style.display = 'flex';
    DOM.globalSearch.value = state.searchQuery;

    switch (viewName) {
        case 'dashboard':
            DOM.headerActionLabel.textContent = 'Issue Book';
            DOM.headerActionBtn.onclick = () => openBorrowModal();
            break;
        case 'books':
            DOM.headerActionLabel.textContent = 'Add Book';
            DOM.headerActionBtn.onclick = () => openBookModal();
            break;
        case 'members':
            DOM.headerActionLabel.textContent = 'Add Member';
            DOM.headerActionBtn.onclick = () => openMemberModal();
            break;
        case 'transactions':
            DOM.headerActionLabel.textContent = 'Issue Book';
            DOM.headerActionBtn.onclick = () => openBorrowModal();
            break;
        default:
            DOM.headerActionBtn.style.display = 'none';
    }
}

// --- Render Controllers ---
async function renderView(viewName) {
    switch (viewName) {
        case 'dashboard':
            await renderDashboard();
            break;
        case 'books':
            await renderBooks();
            break;
        case 'members':
            await renderMembers();
            break;
        case 'transactions':
            await renderTransactions();
            break;
    }
}

// 1. Dashboard View
async function renderDashboard() {
    try {
        const books = await API.getBooks();
        const members = await API.getMembers();
        const transactions = await API.getTransactions();

        // Stats Calculations
        const totalBooks = books.reduce((sum, b) => sum + parseInt(b.totalCopies), 0);
        const availableBooks = books.reduce((sum, b) => sum + parseInt(b.availableCopies), 0);
        const borrowedBooks = totalBooks - availableBooks;
        const overdueBooks = transactions.filter(t => t.status === 'Borrowed' && new Date() > new Date(t.dueDate)).length;

        DOM.statTotal.textContent = totalBooks;
        DOM.statAvailable.textContent = availableBooks;
        DOM.statBorrowed.textContent = borrowedBooks;
        DOM.statOverdue.textContent = overdueBooks;

        // Borrow Rate Ring Chart
        const borrowRate = totalBooks > 0 ? Math.round((borrowedBooks / totalBooks) * 100) : 0;
        DOM.borrowRateText.textContent = `${borrowRate}%`;
        
        const offset = 314.16 - (314.16 * borrowRate) / 100;
        DOM.borrowRateCircle.style.strokeDashoffset = offset;

        // Category distribution bar charts
        const getGenreCount = (genreName) => books.filter(b => b.genre === genreName).length;
        const getGenrePercentage = (genreName) => {
            const total = books.length;
            return total > 0 ? Math.round((getGenreCount(genreName) / total) * 100) : 0;
        };

        const techPerc = getGenrePercentage('Technology');
        DOM.catTechPerc.textContent = `${techPerc}%`;
        DOM.catTechBar.style.width = `${techPerc}%`;

        const scifiFantasyPerc = getGenrePercentage('Sci-Fi') + getGenrePercentage('Fantasy');
        DOM.catScifiPerc.textContent = `${scifiFantasyPerc}%`;
        DOM.catScifiBar.style.width = `${scifiFantasyPerc}%`;

        const otherPerc = 100 - techPerc - scifiFantasyPerc;
        const clampedOther = Math.max(0, otherPerc);
        DOM.catOtherPerc.textContent = `${clampedOther}%`;
        DOM.catOtherBar.style.width = `${clampedOther}%`;

        // Recent Transactions Table
        const sortedTxs = [...transactions].reverse().slice(0, 4);
        DOM.recentTable.innerHTML = '';
        
        if (sortedTxs.length === 0) {
            DOM.recentTable.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--text-muted);">No recent transactions</td></tr>`;
            return;
        }

        sortedTxs.forEach(tx => {
            const tr = document.createElement('tr');
            const statusBadge = tx.status === 'Returned' 
                ? `<span class="badge badge-success">Returned</span>` 
                : `<span class="badge badge-warning">Borrowed</span>`;
                
            tr.innerHTML = `
                <td>
                    <div style="font-weight: 500; color: var(--text-primary); max-width: 200px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                        ${tx.bookTitle}
                    </div>
                </td>
                <td>${tx.memberName}</td>
                <td>${tx.borrowDate}</td>
                <td>${statusBadge}</td>
            `;
            DOM.recentTable.appendChild(tr);
        });
    } catch (err) {
        showToast("Error loading dashboard: " + err.message, "danger");
        console.error("Dashboard error:", err);
    }
}

// 2. Books Catalog View
async function renderBooks() {
    try {
        let books = await API.getBooks();
        const query = state.searchQuery.toLowerCase();
        
        // Apply filters
        if (state.filters.genre !== 'All') {
            books = books.filter(b => b.genre === state.filters.genre);
        }
        if (state.filters.status !== 'All') {
            if (state.filters.status === 'Available') {
                books = books.filter(b => parseInt(b.availableCopies) > 0);
            } else if (state.filters.status === 'Out') {
                books = books.filter(b => parseInt(b.availableCopies) === 0);
            }
        }
        
        // Apply search query
        if (query) {
            books = books.filter(b => 
                b.title.toLowerCase().includes(query) || 
                b.author.toLowerCase().includes(query) || 
                b.isbn.includes(query)
            );
        }

        DOM.booksGrid.innerHTML = '';

        if (books.length === 0) {
            DOM.booksGrid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 4rem; color: var(--text-muted);">
                    <i data-lucide="info" style="width: 48px; height: 48px; margin-bottom: 1rem;"></i>
                    <p>No books match your criteria.</p>
                </div>
            `;
            lucide.createIcons();
            return;
        }

        books.forEach(book => {
            const card = document.createElement('div');
            card.className = 'book-card';
            
            const isAvailable = parseInt(book.availableCopies) > 0;
            const badgeClass = isAvailable ? 'badge-success' : 'badge-danger';
            const badgeLabel = isAvailable ? 'Available' : 'Out of Stock';
            
            card.innerHTML = `
                <div class="book-cover-mock" style="background: ${book.coverGradient}">
                    <span class="book-cover-genre">${book.genre}</span>
                    <span class="book-cover-title">${book.title}</span>
                </div>
                <div class="book-details">
                    <span class="book-title-raw" title="${book.title}">${book.title}</span>
                    <span class="book-author">by ${book.author}</span>
                    <div class="book-availability">
                        <span class="badge ${badgeClass}">${badgeLabel}</span>
                        <span class="avail-count">${book.availableCopies} / ${book.totalCopies} left</span>
                    </div>
                    <div class="book-meta-info">
                        <span class="book-isbn">ISBN: ${book.isbn}</span>
                        <span>Year: ${book.year}</span>
                    </div>
                </div>
                <div class="book-actions">
                    <button class="btn-borrow" ${!isAvailable ? 'disabled' : ''} data-id="${book.id}">
                        Borrow
                    </button>
                    <button class="btn-edit-icon" data-id="${book.id}" title="Edit Book">
                        <i data-lucide="pencil" style="width: 14px; height: 14px;"></i>
                    </button>
                    <button class="btn-edit-icon" style="color: var(--danger-light)" data-delete-id="${book.id}" title="Delete Book">
                        <i data-lucide="trash" style="width: 14px; height: 14px;"></i>
                    </button>
                </div>
            `;
            DOM.booksGrid.appendChild(card);
        });

        // Add event handlers to grid buttons
        DOM.booksGrid.querySelectorAll('.btn-borrow').forEach(btn => {
            btn.onclick = (e) => {
                const bookId = e.currentTarget.dataset.id;
                openBorrowModal(bookId);
            };
        });

        DOM.booksGrid.querySelectorAll('button[data-id]').forEach(btn => {
            if (!btn.classList.contains('btn-borrow')) {
                btn.onclick = (e) => {
                    const bookId = e.currentTarget.dataset.id;
                    openBookModal(bookId);
                };
            }
        });

        DOM.booksGrid.querySelectorAll('button[data-delete-id]').forEach(btn => {
            btn.onclick = async (e) => {
                const bookId = e.currentTarget.dataset.deleteId;
                if (confirm('Are you sure you want to delete this book?')) {
                    try {
                        await API.deleteBook(bookId);
                        showToast('Book deleted successfully', 'success');
                        await renderBooks();
                    } catch (err) {
                        showToast("Failed to delete book: " + err.message, "danger");
                    }
                }
            };
        });

        lucide.createIcons();
    } catch (err) {
        showToast("Error loading books: " + err.message, "danger");
        console.error("Books error:", err);
    }
}

// 3. Members View
async function renderMembers() {
    try {
        let members = await API.getMembers();
        const query = state.searchQuery.toLowerCase();

        if (query) {
            members = members.filter(m => 
                m.name.toLowerCase().includes(query) || 
                m.email.toLowerCase().includes(query) || 
                m.phone.includes(query)
            );
        }

        DOM.membersTable.innerHTML = '';

        if (members.length === 0) {
            DOM.membersTable.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-muted); padding: 2rem;">No members found.</td></tr>`;
            return;
        }

        members.forEach(member => {
            const tr = document.createElement('tr');
            const initials = member.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
            const badgeClass = member.status === 'Active' ? 'badge-success' : 'badge-danger';
            
            tr.innerHTML = `
                <td>
                    <div class="member-profile-cell">
                        <div class="member-avatar">${initials}</div>
                        <div>
                            <div class="member-name-text">${member.name}</div>
                            <div class="member-email-text">${member.email}</div>
                        </div>
                    </div>
                </td>
                <td><code>${member.id}</code></td>
                <td>${member.phone}</td>
                <td>${member.joinDate}</td>
                <td><span class="badge ${badgeClass}">${member.status}</span></td>
                <td>
                    <div class="table-actions">
                        <button class="btn-table-action" data-edit-id="${member.id}" title="Edit Member">
                            <i data-lucide="edit-3" style="width: 16px; height: 16px;"></i>
                        </button>
                        <button class="btn-table-action danger" data-delete-id="${member.id}" title="Delete Member">
                            <i data-lucide="user-minus" style="width: 16px; height: 16px;"></i>
                        </button>
                    </div>
                </td>
            `;
            DOM.membersTable.appendChild(tr);
        });

        DOM.membersTable.querySelectorAll('button[data-edit-id]').forEach(btn => {
            btn.onclick = (e) => {
                const memberId = e.currentTarget.dataset.editId;
                openMemberModal(memberId);
            };
        });

        DOM.membersTable.querySelectorAll('button[data-delete-id]').forEach(btn => {
            btn.onclick = async (e) => {
                const memberId = e.currentTarget.dataset.deleteId;
                if (confirm('Are you sure you want to remove this member?')) {
                    try {
                        await API.deleteMember(memberId);
                        showToast('Member removed successfully', 'success');
                        await renderMembers();
                    } catch (err) {
                        showToast("Failed to remove member: " + err.message, "danger");
                    }
                }
            };
        });

        lucide.createIcons();
    } catch (err) {
        showToast("Error loading members: " + err.message, "danger");
        console.error("Members error:", err);
    }
}

// 4. Transactions Ledger View
async function renderTransactions() {
    try {
        let transactions = await API.getTransactions();
        const query = state.searchQuery.toLowerCase();

        if (query) {
            transactions = transactions.filter(t => 
                t.bookTitle.toLowerCase().includes(query) || 
                t.memberName.toLowerCase().includes(query) || 
                t.status.toLowerCase().includes(query)
            );
        }

        DOM.transactionsTable.innerHTML = '';

        if (transactions.length === 0) {
            DOM.transactionsTable.innerHTML = `<tr><td colspan="8" style="text-align: center; color: var(--text-muted); padding: 2rem;">No transaction records found.</td></tr>`;
            return;
        }

        transactions.forEach(tx => {
            const tr = document.createElement('tr');
            const isOverdue = tx.status === 'Borrowed' && new Date() > new Date(tx.dueDate);
            
            let statusBadge = '';
            if (tx.status === 'Returned') {
                statusBadge = `<span class="badge badge-success">Returned</span>`;
            } else if (isOverdue) {
                statusBadge = `<span class="badge badge-danger">Overdue</span>`;
            } else {
                statusBadge = `<span class="badge badge-warning">Borrowed</span>`;
            }

            const fineText = tx.fineAmount > 0 
                ? `<span style="color: var(--danger-light); font-weight: 600;">$${parseFloat(tx.fineAmount).toFixed(2)}</span>` 
                : `<span style="color: var(--text-muted);">$0.00</span>`;
                
            const actionBtn = tx.status === 'Borrowed' 
                ? `<button class="btn-primary btn-return-action" data-tx-id="${tx.id}">
                     <i data-lucide="corner-down-left" style="width: 14px; height: 14px;"></i> Return
                   </button>` 
                : `<span style="color: var(--text-muted); font-size: 0.85rem;">Completed</span>`;

            tr.innerHTML = `
                <td>
                    <div style="font-weight: 500; color: var(--text-primary);">${tx.bookTitle}</div>
                    <div style="font-size: 0.75rem; color: var(--text-muted);">ID: ${tx.bookId}</div>
                </td>
                <td>
                    <div>${tx.memberName}</div>
                    <div style="font-size: 0.75rem; color: var(--text-muted);">ID: ${tx.memberId}</div>
                </td>
                <td>${tx.borrowDate}</td>
                <td>${tx.dueDate}</td>
                <td>${tx.returnDate || '-'}</td>
                <td>${fineText}</td>
                <td>${statusBadge}</td>
                <td>${actionBtn}</td>
            `;
            DOM.transactionsTable.appendChild(tr);
        });

        DOM.transactionsTable.querySelectorAll('.btn-return-action').forEach(btn => {
            btn.onclick = async (e) => {
                const txId = e.currentTarget.dataset.txId;
                try {
                    const result = await API.returnBook(txId);
                    let msg = 'Book returned successfully.';
                    if (result.fineAmount > 0) {
                        msg += ` Fine charged: $${result.fineAmount.toFixed(2)}`;
                    }
                    showToast(msg, 'success');
                    await renderTransactions();
                } catch (err) {
                    showToast(err.message, 'danger');
                }
            };
        });

        lucide.createIcons();
    } catch (err) {
        showToast("Error loading transactions: " + err.message, "danger");
        console.error("Transactions error:", err);
    }
}

// --- Modal Utilities ---

// 1. Add/Edit Book Modal
async function openBookModal(bookId = null) {
    DOM.formBook.reset();
    if (bookId) {
        DOM.modalBookTitle.textContent = 'Edit Book';
        try {
            const books = await API.getBooks();
            const book = books.find(b => b.id === bookId);
            if (book) {
                DOM.bookFormId.value = book.id;
                DOM.bookTitle.value = book.title;
                DOM.bookAuthor.value = book.author;
                DOM.bookGenre.value = book.genre;
                DOM.bookIsbn.value = book.isbn;
                DOM.bookYear.value = book.year;
                DOM.bookCopies.value = book.totalCopies;
            }
        } catch (err) {
            showToast("Error fetching book: " + err.message, "danger");
        }
    } else {
        DOM.modalBookTitle.textContent = 'Add New Book';
        DOM.bookFormId.value = '';
        DOM.bookYear.value = new Date().getFullYear();
    }
    DOM.modalBook.classList.add('active');
}

function closeBookModal() {
    DOM.modalBook.classList.remove('active');
}

// 2. Add/Edit Member Modal
async function openMemberModal(memberId = null) {
    DOM.formMember.reset();
    if (memberId) {
        DOM.modalMemberTitle.textContent = 'Edit Member Profile';
        DOM.memberStatusGroup.style.display = 'flex';
        try {
            const members = await API.getMembers();
            const member = members.find(m => m.id === memberId);
            if (member) {
                DOM.memberFormId.value = member.id;
                DOM.memberName.value = member.name;
                DOM.memberEmail.value = member.email;
                DOM.memberPhone.value = member.phone;
                DOM.memberStatus.value = member.status;
            }
        } catch (err) {
            showToast("Error fetching member: " + err.message, "danger");
        }
    } else {
        DOM.modalMemberTitle.textContent = 'Add New Member';
        DOM.memberStatusGroup.style.display = 'none';
        DOM.memberFormId.value = '';
    }
    DOM.modalMember.classList.add('active');
}

function closeMemberModal() {
    DOM.modalMember.classList.remove('active');
}

// 3. Borrow Book Modal
async function openBorrowModal(preselectedBookId = null) {
    DOM.formBorrow.reset();

    try {
        const rawBooks = await API.getBooks();
        const rawMembers = await API.getMembers();

        const books = rawBooks.filter(b => parseInt(b.availableCopies) > 0);
        const members = rawMembers.filter(m => m.status === 'Active');

        DOM.borrowBookSelect.innerHTML = '';
        DOM.borrowMemberSelect.innerHTML = '';

        if (books.length === 0) {
            showToast('No books are currently available to borrow.', 'warning');
            return;
        }
        if (members.length === 0) {
            showToast('No active members available to borrow books.', 'warning');
            return;
        }

        members.forEach(member => {
            const option = document.createElement('option');
            option.value = member.id;
            option.textContent = `${member.name} (${member.id})`;
            DOM.borrowMemberSelect.appendChild(option);
        });

        books.forEach(book => {
            const option = document.createElement('option');
            option.value = book.id;
            option.textContent = `${book.title} (Qty: ${book.availableCopies})`;
            if (preselectedBookId && book.id === preselectedBookId) {
                option.selected = true;
            }
            DOM.borrowBookSelect.appendChild(option);
        });

        DOM.modalBorrow.classList.add('active');
    } catch (err) {
        showToast("Error opening checkout form: " + err.message, "danger");
    }
}

function closeBorrowModal() {
    DOM.modalBorrow.classList.remove('active');
}

// --- Toast System ---
function showToast(message, type = 'accent') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let iconName = 'info';
    if (type === 'success') iconName = 'check-circle';
    if (type === 'warning') iconName = 'alert-triangle';
    if (type === 'danger') iconName = 'x-circle';

    toast.innerHTML = `
        <i data-lucide="${iconName}" style="width: 20px; height: 20px;"></i>
        <span>${message}</span>
    `;

    DOM.toastContainer.appendChild(toast);
    lucide.createIcons();

    setTimeout(() => toast.classList.add('show'), 10);

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 5000); // 5 seconds display
}

// --- Event Listeners Mapping ---
function setupEventListeners() {
    // Navigation routing
    DOM.navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const viewName = item.dataset.view;
            navigateTo(viewName);
        });
    });

    // Theme Toggle click
    DOM.themeToggle.addEventListener('click', toggleTheme);

    // Global Search Event
    DOM.globalSearch.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        renderView(state.currentView);
    });

    // Dashboard View Actions
    DOM.btnViewAllTxs.addEventListener('click', () => navigateTo('transactions'));

    // Filters on Books Page
    DOM.filterGenre.addEventListener('change', (e) => {
        state.filters.genre = e.target.value;
        renderBooks();
    });

    DOM.filterStatus.addEventListener('change', (e) => {
        state.filters.status = e.target.value;
        renderBooks();
    });

    // Quick add buttons
    DOM.btnAddBook.addEventListener('click', () => openBookModal());
    DOM.btnAddMember.addEventListener('click', () => openMemberModal());
    DOM.btnQuickBorrow.addEventListener('click', () => openBorrowModal());

    // Modal Close Triggers
    DOM.btnCloseBookModal.addEventListener('click', closeBookModal);
    DOM.btnCancelBook.addEventListener('click', closeBookModal);

    DOM.btnCloseMemberModal.addEventListener('click', closeMemberModal);
    DOM.btnCancelMember.addEventListener('click', closeMemberModal);

    DOM.btnCloseBorrowModal.addEventListener('click', closeBorrowModal);
    DOM.btnCancelBorrow.addEventListener('click', closeBorrowModal);

    // Submits handlers
    DOM.formBook.addEventListener('submit', async (e) => {
        e.preventDefault();
        const bookId = DOM.bookFormId.value;
        const bookData = {
            title: DOM.bookTitle.value,
            author: DOM.bookAuthor.value,
            genre: DOM.bookGenre.value,
            isbn: DOM.bookIsbn.value,
            year: DOM.bookYear.value,
            totalCopies: DOM.bookCopies.value
        };

        try {
            if (bookId) {
                await API.updateBook(bookId, bookData);
                showToast('Book details updated successfully', 'success');
            } else {
                await API.addBook(bookData);
                showToast('New book added to library inventory', 'success');
            }
            closeBookModal();
            await renderView(state.currentView);
        } catch (err) {
            showToast("Failed to save book: " + err.message, "danger");
        }
    });

    DOM.formMember.addEventListener('submit', async (e) => {
        e.preventDefault();
        const memberId = DOM.memberFormId.value;
        const memberData = {
            name: DOM.memberName.value,
            email: DOM.memberEmail.value,
            phone: DOM.memberPhone.value,
            status: DOM.memberStatus.value
        };

        try {
            if (memberId) {
                await API.updateMember(memberId, memberData);
                showToast('Member details updated successfully', 'success');
            } else {
                await API.addMember(memberData);
                showToast('New member registered successfully', 'success');
            }
            closeMemberModal();
            await renderView(state.currentView);
        } catch (err) {
            showToast("Failed to save member: " + err.message, "danger");
        }
    });

    DOM.formBorrow.addEventListener('submit', async (e) => {
        e.preventDefault();
        const bookId = DOM.borrowBookSelect.value;
        const memberId = DOM.borrowMemberSelect.value;
        const dueDays = parseInt(DOM.borrowDueDays.value) || 14;

        try {
            await API.borrowBook(bookId, memberId, dueDays);
            showToast('Book checked out successfully!', 'success');
            closeBorrowModal();
            await renderView(state.currentView);
        } catch (err) {
            showToast(err.message, 'danger');
        }
    });

    window.addEventListener('click', (e) => {
        if (e.target === DOM.modalBook) closeBookModal();
        if (e.target === DOM.modalMember) closeMemberModal();
        if (e.target === DOM.modalBorrow) closeBorrowModal();
    });
}
