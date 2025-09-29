const express = require("express");
const  books  = require("../data/books.json");
const  users  = require("../data/users.json");
const { UserModel, BookModel } = require("../models");

const { getAllBooks, addNewBook, updateBookById } = require("../controllers/book-controller");
const { getSingleBookById, deleteBookById } = require("../controllers/book-controller");
const { getAllIssuedBooks } = require("../controllers/book-controller");

const router = express.Router();

// Get all books
// router.get("/", (req, res) => {
//     res.status(200).json({ success: true, data: books });
// });

router.get("/", getAllBooks);


// router.get("/issued/for-users", (req, res) => {
//     const issuedBooks = users.filter((user) => user.issuedBook);

//     const issuedBooksdata = [];
//     issuedBooks.forEach((user) => {
//         const book = books.find((book) => book.id === parseInt(user.issuedBook));

//         if (book) {
//         book.issuedBy = user.name;
//         book.issuedDate = user.issuedDate;
//         book.returnDate = user.returnDate;
//         issuedBooksdata.push(book);
//         }
//     });
//     if(!issuedBooksdata.length === 0){
//         return res.status(404).json({
//              success: false,
//               message: "No books are issued"
//              });
//     }
//     res.status(200).json({
//         success: true,
//          data: issuedBooksdata
//          });
// });
router.get("/issued/for-users", getAllIssuedBooks);



// Get book by ID
// router.get("/:id", (req, res) => {
//     const { id } = req.params;
//     const book = books.find((each) => each.id === parseInt(id));
//     if (!book) {
//         return res.status(404).json({ success: false, message: `Book not found with ID: ${id}` });
//     }
//     res.status(200).json({ success: true, data: book });
// });
router.get("/:id", getSingleBookById);


// Create new book
// router.post("/", (req, res) => {
//     const { id, title, author, publishedDate, genre } = req.body;

//     if (!id || !title || !author || !publishedDate || !genre) {
//         return res.status(400).json({ success: false, message: "All fields are required" });
//     }

//     const existingBook = books.find((each) => each.id === parseInt(id));
//     if (existingBook) {
//         return res.status(409).json({ success: false, message: `Book already exists with ID: ${id}` });
//     }

//     const newBook = { id: parseInt(id), title, author, publishedDate, genre };
//     books.push(newBook);

//     res.status(201).json({ success: true, message: "Book created successfully", data: newBook });
// });
router.post("/", addNewBook);

// Update book
// router.put("/:id", (req, res) => {
//     const { id } = req.params;
//     const { data } = req.body;

//     const bookIndex = books.findIndex((each) => each.id === parseInt(id));
//     if (bookIndex === -1) {
//         return res.status(404).json({ success: false, message: `Book not found with ID: ${id}` });
//     }

//     books[bookIndex] = { ...books[bookIndex], ...data };
//     res.status(200).json({ success: true, message: "Book updated successfully", data: books[bookIndex] });
// });
 router.put("/:id", updateBookById);

// // Delete book
// router.delete("/:id", (req, res) => {
//     const { id } = req.params;
//     const index = books.findIndex((each) => each.id === parseInt(id));
//     if (index === -1) {
//         return res.status(404).json({ success: false, message: `Book not found with ID: ${id}` });
//     }

//     books.splice(index, 1);
//     res.status(200).json({ success: true, message: "Book deleted successfully" });
// });
// // Delete book
router.delete("/:id", deleteBookById);

module.exports = router;
