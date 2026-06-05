const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require("../model/userModel");



  const signup = async(req,res)=> {

    const { name, email, password, role } = req.body;

    try {

      if (!name || !email || !password) {

        return res.status(400).json({
          message: "All fields are required"
        });
      }

      const userExist = await User.findOne({ email });

      if (userExist) {
        return res.status(400).json({
          message: "User already exists"
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await User.create({
        name,
        email,
        password: hashedPassword,
        role
      });

      if (!user) {
        return res.status(500).json({
          message: "Error creating user"
        });
      }

      res.status(201).json({
        message: "User created successfully",
        user
      });

    } catch (error) {
      console.error(error);
      res.status(500).json({
        message: "Internal server error"
      });
    }
  };


const signin = async(req,res)=>{

              const { email, password } = req.body;

        try {
                if(!email || !password){
                    return res.status(400).json({
                        message:"All fields are required"
                    })
                }

            const user = await User.findOne({email});

            if (!user) {
                return res.status(400).json({
                    message: "User not found"
                });
            }

            const isMatch = await bcrypt.compare(
                password,
                user.password
            );

            if (!isMatch) {
                return res.status(400).json({
                    message: "Incorrect password"
                });
            }

            const payload = {
                userId: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            };

            const token = jwt.sign(
                payload,
                process.env.JWT_SECRET,
                { expiresIn: "1d" }
            );

            res.status(200).json({
                message: "Login successful",
                token,
                user:{
                    userId:user._id,
                    name:user.name,
                    email:user.email,
                    role:user.role
                }
            });

        } catch (error) {

            return res.status(500).json(
                
                {
                message: "Internal server error",
                error:error.message
            });

        }
    };


const getUsers = async(req,res)=>{
    try{
        const users = await User.find();
        res.status(200).json(users);
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
};


const getUser = async(req,res)=>{
    try{
        const user = await User.findById(req.params.id).select('-password');

        if(!user){
            return res.status(404).json({message:"User not found"});
        }

        res.status(200).json(user);
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
};


const updateUser = async(req,res)=>{
    try{
        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );

        res.status(200).json(user);
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
};


const deleteUser = async(req,res)=>{
    try{
        await User.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message:"User Deleted"
        });
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
};

module.exports = {
    signup,
    signin,
    getUsers,
    getUser,
    updateUser,
    deleteUser
};