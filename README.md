# Book Tracker

**Developed by:**
- Nurul Amira Syafiqah binti Noor Faizul (2025184671)
- Nur Athirah binti Zulkifli (2025140349)

**Class (Group):**
- CDIM2624C

## Project Description
Book Tracker is a web-based application designed to help users tracking and managing books and borrowers efficiently in a library. It includes a dashboard with summary cards and charts, books and borrowers data pages with filter, borrower profile view, and supports dark/light mode. The application simulates authentication using hardcoded credentials and does not require a database.

---

## Features
- **Authentication Page (Login/Register)**
  - Users can login using hardcoded credentials: **Username:** `admin`, **Password:** `1234`.
  - Clear error messages are displayed for invalid username/password. 
- **Navigation Menu**
  - Responsive navigation bar linking Dashboard, Books, and Borrowers pages.
  - Works on desktop and mobile devices
- **Dashboard Page**
  - Displays summary cards (Total Books, Borrowers, Available Books, Borrowed Books, Returned Books, Overdue Books).
  - Includes charts using ApexCharts for borrowings activity trends, and books distribution by category and language.
  - Visual charts including line, and stacked bar for meaningful data insights. 
- **Books Page**
  - View a list of books with details: Book ID, Title, Language, Author, Category, Status.
  - Filter books by language, category, and status.
  - Displays filtered count dynamically.
- **Borrowers Page**
  - View a list of borrowers with details: Borrowers ID, Name, Book Borrowed, Borrow Date, Due Date, Return Date, Status, Action (View button to display borrower profile).
  - Filter borrowers by borrowing status.
  - Displays filtered count dynamically.
- **Borrower Profile**
  - From the Borrowers Page via the View button in the Action column, the borrower profile will dipslay. 
  - Borrower Profile Page displays Borrower Informantion (displays ID, Name, and other relevant personal details) and Borrowing Details (shows borrowed books with Borrow Date, Due Date, Returned Date, and Status)
  - The Back to Borrowers Records button ensures smooth navigation back to the main borrowers records page.
- **Dark Mode / Light Mode**  
  - Users can toggle between dark and light themes. 
- **Search Bar**
  - Present on navigation bar for UI purposes
  - Not functional; serves as a placeholder/interface only

---

## Instructions to Test Login
1. Open `index.html` (login page) in a web browser.
2. Login using the hardcoded credentials:
   - **Username:** `admin`
   - **Password:** `1234`
3. If login credentials are invalid, an error message will appear.  
4. After successful login, you will be redirected to the Dashboard page.
5. Navigate to **Books** or **Borrowers** pages to test filters and view summary cards and chart at the **Dashboard** page. 
6. At **Borrowers** page, in the Action column, click the **View** button for **BR001**.
7. Review the **Borrower Profile** Page, which displays borrower info and borrowing details.
8. Use the **Back to Borrowers Records** button to return to the **Borrowers Records/Lists**.
9. Switch between **dark mode and light mode** using the toggle button. 
10. Click the **Logout** button to return to the login page

---

## Frameworks/Libraries Used
- [Bootstrap 5](https://getbootstrap.com/) – For responsive layout and UI components.
- [Font Awesome](https://fontawesome.com/) – For icons.
- [ApexCharts](https://apexcharts.com/) – For interactive charts and visualizations.
- **JavaScript** – For DOM manipulation, form validation, and filtering.
- **CSS3 (Custom CSS & Theme Variables)** – For styling, layout customization, and dark/light mode support.

---

## Notes
- Login is handled with hardcoded credentials (`admin` / `1234`); no registration or database is used.
- Dark mode/light mode affects all pages, including the profile page.
- Search bar is present but not functional; it serves as a UI placeholder only.