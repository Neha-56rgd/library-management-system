const express = require("express");
const usersRouter = require("./routes/users");
const booksRouter = require("./routes/books");

const dotenv = require("dotenv");

//import database connection
const DbConnection = require("./databaseConnection");

const app = express();
const port = 8081;

dotenv.config();
DbConnection();

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({ message: "Welcome to the Home Page!" });
});

app.use("/users", usersRouter);
app.use("/books", booksRouter);

app.listen(port, () => {
    console.log(`✅ Server is running at http://localhost:${port}`);
});