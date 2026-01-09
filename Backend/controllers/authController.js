
import User from '../models/user.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Signup User
export const signupUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const userExists = await User.findOne({ email }); // Check if user already exists

        if (userExists) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashPassword = await bcrypt.hash(password, 10); // Hash the password
        await User.create({ 
            name, 
            email, 
            password: hashPassword 
        }); // Create new user

        res.json({ message: "User registered successfully" });
    } catch (error) {
        res.status(500).json({ message: "server error",error});
    }   
};



//Login User

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        //check if user exists
        const user = await User.findOne({ email }); // Find user by email
        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }


        // Compare passwords
        const match = await bcrypt.compare(password, user.password); 
        if (!match) {
            return res.status(400).json({ message: "Invalid credentials" });
        }


        // Generate JWT token
        const token = jwt.sign(
            {id: user._id},
            process.env.JWT_SECRET,
            {expiresIn: '7d'}
        );
        res.json({
             message: "Login successful", 
             token,
             user: {
                id: user._id,
                name: user.name,
                email: user.email
             }
        });

    } catch (error) {
        res.status(500).json({ message: "server error", error });
    }
};
