const express = require("express");
const  books  = require("../data/books.json");
const  users  = require("../data/users.json");


const { UserModel, BookModel } = require("../models");
const { getAllUsers, addNewUser, updateUserById } = require("../controllers/user-controller");
const { getSingleUserById, deleteUserById, getUserSubscriptionDetails } = require("../controllers/user-controller");
const router = express.Router();

// 👥 Get All Users
// router.get("/", (req, res) => {
//     res.status(200).json({
//         success: true,
//         data: users
//     });
// });

router.get("/", getAllUsers);

// 🔍 Get User by ID
// router.get("/:id", (req, res) => {
//     const { id } = req.params;
//     const user = users.find((each) => each.id === parseInt(id));

//     if (!user) {
//         return res.status(404).json({
//             success: false,
//             message: `User not found with ID: ${id}`
//         });
//     }

//     res.status(200).json({
//         success: true,
//         data: user
//     });
// });
router.get("/:id",getSingleUserById) 

// ➕ Create/Register New User
// router.post("/", (req, res) => {
//     const { id, name, email, password, subscriptionType, subscriptionDate } = req.body;

//     if (!id || !name || !email || !password || !subscriptionType || !subscriptionDate) {
//         return res.status(400).json({
//             success: false,
//             message: "All fields are required"
//         });
//     }

//     const existingUser = users.find((each) => each.id === parseInt(id));
//     if (existingUser) {
//         return res.status(409).json({
//             success: false,
//             message: `User already exists with ID: ${id}`
//         });
//     }
//     const newUser = {
//         id: parseInt(id),
//         name,
//         email,
//         password,
//         subscriptionType,
//         subscriptionDate
//     };

//     users.push(newUser);

//     res.status(201).json({
//         success: true,
//         message: "User created successfully",
//         data: newUser
//     });
// });
router.post("/", addNewUser);

// ✏️ Update User by ID
//router.put("/:id", (req, res) => {
//     const { id } = req.params;
//     const { data } = req.body;

//     const userIndex = users.findIndex((each) => each.id === parseInt(id));
//     if (userIndex === -1) {
//         return res.status(404).json({
//             success: false,
//             message: `User not found with ID: ${id}`
//         });
//     }

//     users[userIndex] = {
//         ...users[userIndex],
//         ...data
//     };

//     res.status(200).json({
//         success: true,
//         message: "User updated successfully",
//         data: users[userIndex]
//     });
// });
router.put("/:id", updateUserById);

// 🗑️ Delete User by ID
// router.delete("/:id", (req, res) => {
//     const { id } = req.params;

//     const userIndex = users.findIndex((each) => each.id === parseInt(id));
//     if (userIndex === -1) {
//         return res.status(404).json({
//             success: false,
//             message: `User not found with ID: ${id}`
//         });
//     }

//     users.splice(userIndex, 1);

//     res.status(200).json({
//         success: true,
//         message: "User deleted successfully"
//     });
// });
router.delete("/:id", deleteUserById);

// Users subscriptions details
// router.get("/subscription/:id", (req, res) => {
//     const { id } = req.params;
//     const user = users.find((each) => each.id === parseInt(id));

//     if (!user) {
//         return res.status(404).json({
//             success: false,
//             message: `User not found with ID: ${id}`
//         });
//     }
//      const getDateInDays = (dateString = '') => {
//         const date = dateString ? new Date(dateString) : new Date();
//         return Math.floor(date.getTime() / (1000 * 60 * 60 * 24));
//     };
//     // Subscription duration (in days)
//     const getSubscriptionDays = (type) => {
//         if (type === "Basic") return 90;
//         if (type === "Standard") return 180;
//         if (type === "Premium") return 365;
//         return 0;
//     };

//     // subcription Expiration Calculation
//     // January 1, 1979 UTC // milliseconds 

//     let returnDate = getDateInDays(user.subscriptionDate);
//     let currentDate = getDateInDays();
//     let subscriptionEndDate = getDateInDays(user.subscriptionDate);
//     let subscriptionExpiration = getDateInDays(user.subscriptionDate);

//     const data = {
//         ...user,
//         subscriptionExpired: currentDate > subscriptionEndDate,
//         subscriptionDaysLeft: subscriptionExpiration - currentDate,
//         daysLeftForExpiration: returnDate - currentDate,
//         returnDate: returnDate < currentDate ? "Book is overdue" : returnDate,
//         fine: returnDate < currentDate ? subscriptionExpiration <= currentDate ? 200 : 100 : 0
//     };


//     res.status(200).json({
//         success: true,
//         data: {
//             subscriptionDate: user.subscriptionDate,
//             fine: data.fine,
//             subscriptionExpired: data.subscriptionExpired,
//             daysLeftForExpiration: data.daysLeftForExpiration,
//             returnDate: data.returnDate

//         }
//     });
// });
router.get("/subscription/:id", getUserSubscriptionDetails);


module.exports = router;