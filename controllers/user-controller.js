const {BookModel, UserModel} = require('../models');
const issuedUser = require('../dtos/user.dto');

// router.get("/", (req, res) => {
//     res.status(200).json({
//         success: true,
//         data: users
//     });
// });
exports.getAllUsers = async (req, res) => {
    const users = await UserModel.find();
    if(users.length === 0){
        return res.status(404).json({
            success: false,
            message: "No users found"
        });
    }
    res.status(200).json({
        success: true,
        data: users
    });
}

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
exports.getSingleUserById = async (req, res) => {
    const { id } = req.params;
    const user = await UserModel.findById(id);
    if (!user) {
        return res.status(404).json({ 
            success: false, 
            message: `User not found with ID: ${id}` });
    }
    res.status(200).json({ 
        success: true, 
        data: user });
    }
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
exports.addNewUser = async (req, res) => {
     const {data} = req.body;
    if(!data || Object.keys(data).length === 0){
        return res.status(400).json({
            success: false,
            message: "please provide book details"
        });
    }

    await UserModel.create(data);
    // res.status(201).json({
    //     success: true,
    //     message: "User created successfully",
    //     data: data
    // });
    const allUsers = await UserModel.find();
    res.status(201).json({
        success: true,
        message: "User added successfully",
        data: allUsers
    });
}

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

exports.updateUserById = async (req, res) => {
    const { id } = req.params;
    const { data } = req.body;
    if(!data || Object.keys(data).length === 0){
        return res.status(400).json({
            success: false,
            message: "Please provide book details"
        });
    }
    const updatedUser = await UserModel.findOneAndUpdate(
                {_id: id},
                {$set: data},
                {new: true},
            );
            if(!updatedUser){
                return res.status(404).json({
                    success: false,
                    message: "User not found"
                });
            }
            res.status(200).json({
                success: true,
                message: "User updated successfully",
                data: updatedUser
    });
}
// 🗑️ Delete User by ID
//router.delete("/:id", (req, res) => {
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
exports.deleteUserById = async (req, res) => {
     const { id } = req.params;
    const User = await UserModel.findById({ _id: id });
    if (!User) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }
    await UserModel.findByIdAndDelete(id);
    res.status(200).json({
        success: true,
        message: "User deleted successfully",
        data: User
    });
}

// Users subscriptions details
//router.get("/subscription/:id", (req, res) => {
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

exports.getUserSubscriptionDetails = async (req, res) => {
    const { id } = req.params;
    const user = await UserModel.findById(id);
    if (!user) {
        return res.status(404).json({
            success: false,
            message: `User not found with ID: ${id}`
        });
    }
        const getDateInDays = (dateString = '') => {
        const date = dateString ? new Date(dateString) : new Date();
        return Math.floor(date.getTime() / (1000 * 60 * 60 * 24));
    }
    // Subscription duration (in days)
    const getSubscriptionDays = (type) => {
        if (type === "Basic") return 90;
        if (type === "Standard") return 180;
        if (type === "Premium") return 365;
        return 0;
    };
    // subcription Expiration Calculation
    // January 1, 1979 UTC // milliseconds 
    let returnDate = getDateInDays(user.subscriptionDate);
    let currentDate = getDateInDays();
    let subscriptionEndDate = getDateInDays(user.subscriptionDate);
    let subscriptionExpiration = getDateInDays(user.subscriptionDate);
    const data = {
        ...user,
        subscriptionExpired: currentDate > subscriptionEndDate,
        subscriptionDaysLeft: subscriptionExpiration - currentDate,
        daysLeftForExpiration: returnDate - currentDate,
        returnDate: returnDate < currentDate ? "Book is overdue" : returnDate,
        fine: returnDate < currentDate ? subscriptionExpiration <= currentDate ? 200 : 100 : 0
    };
    res.status(200).json({
        success: true,
        data: {
            subscriptionDate: user.subscriptionDate,
            fine: data.fine,
            subscriptionExpired: data.subscriptionExpired,
            daysLeftForExpiration: data.daysLeftForExpiration,
            returnDate: data.returnDate
        }
    });
};



