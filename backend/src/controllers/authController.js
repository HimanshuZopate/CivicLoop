
import bcrypt from "bcryptjs";
import User from "../models/User.js";

// Register a new citizen
export const registerUser = async (req, res) => {
    try {
        const { fullName, email, password, phone } = req.body;

        // 1. Validate required fields
        if (!fullName || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Full name, email and password are required."
            });
        }

        // 2. Validate password length
        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 8 characters."
            });
        }

        // 3. Check whether email already exists
        const existingUser = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "An account with this email already exists."
            });
        }

        // 4. Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // 5. Create user
        // Role is deliberately fixed to citizen.
        const user = await User.create({
            fullName,
            email,
            password: hashedPassword,
            phone,
            role: "citizen"
        });

        // 6. Send safe response (never return password)
        return res.status(201).json({
            success: true,
            message: "Registration successful.",
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        // Handle duplicate email index errors
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "An account with this email already exists."
            });
        }

        console.error("Registration error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }
};
