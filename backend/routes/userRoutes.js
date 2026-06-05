const express = require("express");
const { getUsers, getUser, updateUser, deleteUser, signup, signin } = require("../controllers/userController");
const userAuth = require("../middlewares/userAuth");
const isAdmin = require("../middlewares/isAdmin");

const userRoutes = express.Router();



userRoutes.post("/signup", signup);

userRoutes.post('/signin',signin)

userRoutes.get("/view/:id",userAuth, getUser);

userRoutes.put("/update/:id",userAuth, updateUser);

userRoutes.delete("/delete/:id",userAuth, deleteUser);

userRoutes.get("/viewall",userAuth, isAdmin, getUsers);

module.exports = userRoutes;