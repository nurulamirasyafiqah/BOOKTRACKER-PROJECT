// Books Page Filter
const languageFilter = document.getElementById('languageFilter');
const categoryFilter = document.getElementById('categoryFilter');
const statusFilter = document.getElementById('statusFilter');
const bookRows = document.querySelectorAll('.table-books tbody tr');
const filterCountBooks = document.getElementById('filterCountBooks'); 

if (languageFilter && categoryFilter && statusFilter && bookRows.length > 0) {
  function filterBooksTable() {
    const selectedLanguage = languageFilter.value;
    const selectedCategory = categoryFilter.value;
    const selectedStatus = statusFilter.value;

    let visibleCount = 0; 

    bookRows.forEach(row => {
      const language = row.querySelector('td:nth-child(3)').textContent.trim();
      const category = row.querySelector('td:nth-child(5) span').textContent.trim();
      const status = row.querySelector('td:nth-child(6)').textContent.trim();

      const languageMatch = selectedLanguage === 'all' || language === selectedLanguage;
      const categoryMatch = selectedCategory === 'all' || category === selectedCategory;
      const statusMatch = selectedStatus === 'all' || status.includes(selectedStatus);

      if (languageMatch && categoryMatch && statusMatch) {
        row.style.display = '';
        visibleCount++; 
      } else {
        row.style.display = 'none';
      }
    });

    if (filterCountBooks) {
      filterCountBooks.textContent = `Showing: ${visibleCount} books`;
    }
  }

  languageFilter.addEventListener('change', filterBooksTable);
  categoryFilter.addEventListener('change', filterBooksTable);
  statusFilter.addEventListener('change', filterBooksTable);

  filterBooksTable();
}

// Borrowers Page Filter
const borrowersStatusFilter = document.getElementById('borrowersStatusFilter');
const borrowersRows = document.querySelectorAll('.table-borrowers tbody tr');
const filterCountBorrowers = document.getElementById('filterCountBorrowers');

if (borrowersStatusFilter && borrowersRows.length > 0) {
  function filterBorrowersTable() {
    const selectedStatus = borrowersStatusFilter.value;
    let visibleCount = 0; 

    borrowersRows.forEach(row => {
      const statusText = row.querySelector('td:nth-child(7)').textContent.trim();
      const showRow = selectedStatus === 'all' || statusText.includes(selectedStatus);

      row.style.display = showRow ? '' : 'none';

      if (showRow) visibleCount++; 
    });

    if (filterCountBorrowers) {
      filterCountBorrowers.textContent = `Showing: ${visibleCount} borrowers`;
    }
  }

  borrowersStatusFilter.addEventListener('change', filterBorrowersTable);

  filterBorrowersTable();
}
