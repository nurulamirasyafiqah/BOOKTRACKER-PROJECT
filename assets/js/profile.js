const borrowers = [
  {
    id: "BR001",
    name: "Siti Sarah",
    email: "sarahsiti@gmail.com",
    phone: "012-3456789",
    borrowedBooks: [
      { title: "Harry Potter and the Philosopher’s Stone", 
        borrowDate: "25/12/2025", 
        dueDate: "31/12/2025", 
        returnDate: "-", 
        status: "Borrowed"
    }
    ],
  },
  {
    id: "BR002",
    name: "Nur Ain",
    email: "nurain@gmail.com",
    phone: "013-9876543",
    borrowedBooks: [
      { title: "Pride and Prejudice", 
        borrowDate: "10/8/2025", 
        dueDate: "17/8/2025", 
        returnDate: "17/8/2025", 
        status: "Returned"
    }
    ],
  },
  {
    id: "BR003",
    name: "Ainun Sailah",
    email: "ainun@gmail.com",
    phone: "014-1122334",
    borrowedBooks: [
      { title: "The Diary of a Young Girl", 
        borrowDate: "25/12/2025", 
        dueDate: "31/12/2025", 
        returnDate: "-", 
        status: "Borrowed"
    }
    ],
  },
  {
    id: "BR004",
    name: "Nur Syafiqah",
    email: "nursyafiqah@gmail.com",
    phone: "012-9988776",
    borrowedBooks: [
      { title: "1984", 
        borrowDate: "1/9/2025", 
        dueDate: "7/9/2025", 
        returnDate: "7/9/2025", 
        status: "Returned"
    }
    ],
  },
  {
    id: "BR005",
    name: "Ika Farhana",
    email: "ikafarhana@gmail.com",
    phone: "013-4455667",
    borrowedBooks: [
      { title: "The Origin of Species", 
        borrowDate: "25/12/2025", 
        dueDate: "31/12/2025", 
        returnDate: "-", 
        status: "Borrowed"
    }
    ],
  },
  {
    id: "BR006",
    name: "Daniel Iman",
    email: "danieliman@gmail.com",
    phone: "012-2233445",
    borrowedBooks: [
      { title: "The Wright Brothers", 
        borrowDate: "20/9/2025", 
        dueDate: "27/9/2025", 
        returnDate: "27/9/2025", 
        status: "Returned"
    }
    ],
  },
  {
    id: "BR007",
    name: "Nur Alia",
    email: "nuralia@gmail.com",
    phone: "013-6677889",
    borrowedBooks: [
      { title: "Matilda", 
        borrowDate: "25/12/2025", 
        dueDate: "31/12/2025", 
        returnDate: "-", 
        status: "Borrowed"
    }
    ],
  },
  {
    id: "BR008",
    name: "Nik Amirul",
    email: "nikamirul@gmail.com",
    phone: "012-3344556",
    borrowedBooks: [
      { title: "Falsafah Pendidikan Islam", 
        borrowDate: "5/10/2025", 
        dueDate: "11/10/2025", 
        returnDate: "-", 
        status: "Overdue"
    }
    ],
  },
  {
    id: "BR009",
    name: "Siti Imanina",
    email: "sitiimanina@gmail.com",
    phone: "013-7788990",
    borrowedBooks: [
      { title: "Sejarah Melayu", 
        borrowDate: "10/10/2025", 
        dueDate: "17/10/2025", 
        returnDate: "-", 
        status: "Overdue"
    }
    ],
  },
  {
    id: "BR010",
    name: "Nur Fitri",
    email: "nurfitri@gmail.com",
    phone: "012-5566778",
    borrowedBooks: [
      { title: "Puteri Gunung Ledang", 
        borrowDate: "21/10/2025", 
        dueDate: "28/10/2025", 
        returnDate: "28/10/2025", 
        status: "Returned"
    }
    ],
  },
  {
    id: "BR011",
    name: "Qhairunnisa",
    email: "qhairunnisa@gmail.com",
    phone: "013-2233445",
    borrowedBooks: [
      { title: "Di Bawah Bayangan Pohon Delima", 
        borrowDate: "25/12/2025", 
        dueDate: "31/12/2025", 
        returnDate: "-", 
        status: "Borrowed"
    }
    ],
  },
  {
    id: "BR012",
    name: "Nurul Amira",
    email: "nurulamira@gmail.com",
    phone: "012-3344556",
    borrowedBooks: [
      { title: "Pengantar Sosiologi", 
        borrowDate: "7/11/2025", 
        dueDate: "14/11/2025", 
        returnDate: "14/11/2025", 
        status: "Returned"
    }
    ],
  },
  {
    id: "BR013",
    name: "Siti Aisyah",
    email: "sitiaisyah@gmail.com",
    phone: "013-6677889",
    borrowedBooks: [
      { title: "Siri Teladan Kanak-kanak", 
        borrowDate: "25/12/2025", 
        dueDate: "31/12/2025", 
        returnDate: "-", 
        status: "Borrowed"
    }
    ],
  },
  {
    id: "BR014",
    name: "Aqil Imran",
    email: "aqilimran@gmail.com",
    phone: "012-1122334",
    borrowedBooks: [
      { title: "Rashid Rida Pengaruhnya di Malaysia", 
        borrowDate: "1/12/2025", 
        dueDate: "8/12/2025", 
        returnDate: "8/12/2025", 
        status: "Returned"
    }
    ],
  },
  {
    id: "BR015",
    name: "Alif Aiman",
    email: "alifaiman@gmail.com",
    phone: "013-4455667",
    borrowedBooks: [
      { title: "Kampung Boy", 
        borrowDate: "11/12/2025", 
        dueDate: "18/12/2025", 
        returnDate: "-", 
        status: "Overdue"
    }
    ],
  }
];

const params = new URLSearchParams(window.location.search);
const borrowerId = params.get("id");

const borrower = borrowers.find(b => b.id === borrowerId);

if (borrower) {
  // Populate Borrower Info
  document.getElementById("borrowerID").textContent = borrower.id;
  document.getElementById("borrowerName").textContent = borrower.name;
  document.getElementById("borrowerEmail").textContent = borrower.email;
  document.getElementById("borrowerPhone").textContent = borrower.phone;

  // Populate Borrowing Details
  const book = borrower.borrowedBooks[0];

  const statusEl = document.getElementById("bookStatus");

  document.getElementById("bookTitle").textContent = book.title;
  document.getElementById("borrowDate").textContent = book.borrowDate;
  document.getElementById("dueDate").textContent = book.dueDate;
  document.getElementById("returnDate").textContent = book.returnDate;
  document.getElementById("bookStatus").textContent = book.status;
  statusEl.textContent = book.status;

  statusEl.className = "badge";

  if (book.status === "Borrowed") {
  statusEl.classList.add("badge-status-borrowed");
} else if (book.status === "Returned") {
  statusEl.classList.add("badge-status-returned");
} else if (book.status === "Overdue") {
  statusEl.classList.add("badge-status-overdue");
}

}
