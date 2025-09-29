const {BookModel, UserModel} = require('../models');
const issuedBook = require('../dtos/book.dto');


// const getAllBooks = () => {

// }
//     getAllBooks,
//     getSingleBookById
// }
// router.get("/", (req, res) => {
//     res.status(200).json({ success: true, data: books });
// });
exports.getAllBooks = async(req, res) => {
    const books = await BookModel.find();
    if(books.length === 0){
        return res.status(404).json({ 
            success: false, 
            message: "No books found"
         });
    }
    res.status(200).json({
        success: true,
        data: books
    })
 }

 // router.get("/:id", (req, res) => {
//     const { id } = req.params;
//     const book = books.find((each) => each.id === parseInt(id));
//     if (!book) {
//         return res.status(404).json({ success: false, message: `Book not found with ID: ${id}` });
//     }
//     res.status(200).json({ success: true, data: book });
// });
exports.getSingleBookById = async (req, res) => {
    const { id } = req.params;
    const book = await BookModel.findById(id);
    if (!book) {
        return res.status(404).json({ 
            success: false, 
            message: `Book not found with ID: ${id}` });
    }
    res.status(200).json({ 
        success: true, 
        data: book });

 }
//  router.get("/issued/for-users", (req, res) => {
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
exports.getAllIssuedBooks = async (req, res) => {
    const users = await UserModel.find({
        issuedBook: { $exists: true },
    }).populate("issuedBook");
    const issuedBooksdata = users.map((user) =>{
        return new issuedBook(user);
    });
    if(issuedBooksdata.length === 0){
        return res.status(404).json({
             success: false,
              message: "No books are issued"
             });
    }
    res.status(200).json({
        success: true,
         data: issuedBooksdata
         });

    }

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
// }
exports.addNewBook = async (req, res) => {
    const {data} = req.body;
    if(!data || Object.keys(data).length === 0){
        return res.status(400).json({
            success: false,
            message: "please provide book details"
        });
    }

    await BookModel.create(data);
    // res.status(201).json({
    //     success: true,
    //     message: "Book created successfully",
    //     data: data
    // });
    const allBooks = await BookModel.find();
    res.status(201).json({
        success: true,
        message: "Book added successfully",
        data: allBooks
    });
}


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

exports.updateBookById = async (req, res) => {
    const { id } = req.params;
    const { data } = req.body;
    if(!data || Object.keys(data).length === 0){
        return res.status(400).json({
            success: false,
            message: "Please provide book details"
        });
    }
    const updatedBook = await bookModel.findOneAndUpdate(
                {_id: id},
                {$set: data},
                {new: true},
            );
            if(!updatedBook){
                return res.status(404).json({
                    success: false,
                    message: "Book not found"
                });
            }
            res.status(200).json({
                success: true,
                message: "Book updated successfully",
                data: updatedBook
    });
}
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

exports.deleteBookById = async (req, res) => {
    const { id } = req.params;
    const Book = await BookModel.findById({ _id: id });
    if (!Book) {
        return res.status(404).json({
            success: false,
            message: "Book not found"
        });
    }
    await BookModel.findByIdAndDelete(id);
    res.status(200).json({
        success: true,
        message: "Book deleted successfully",
        data: Book
    });
}
