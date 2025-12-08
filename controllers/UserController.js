import crypto from "crypto";
import UserModel from "../models/UserModel.js";

class UserController {

    static async getData(req, res) {
        try {
            const userId = req.user_id;

            const data = await UserModel.getData(userId);

            if (!data) {
                return res.status(404).json({
                    success: false,
                    message: "User not found",
                    data: null
                });
            }

            return res.status(200).json({
                success: true,
                message: "User data retrieved",
                data: data
            });

        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message,
                data: null
            });
        }
    }



    static async createUser(req, res) {
        try {
            const { name, email, password } = req.body;

            if (!name || !email || !password) {
                return res.status(400).json({
                    success: false,
                    message: "Missing required fields",
                    data: null
                });
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(email)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid email",
                    data: null
                });
            }

            const passwordHash = crypto
                .createHash("sha256")
                .update(password)
                .digest("hex");

            const newUser = await UserModel.createUser({
                name,
                email,
                password: passwordHash
            });

            return res.status(201).json({
                success: true,
                message: "User created",
                data: newUser
            });

        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message,
                data: null
            });
        }
    }



    static async updateUser(req, res) {
        try {
            const userId = req.user_id;
            const { name, email, password } = req.body;

            const updateData = {};

            if (name) updateData.name = name;
            if (email) updateData.email = email;

            if (password) {
                updateData.password = crypto
                    .createHash("sha256")
                    .update(password)
                    .digest("hex");
            }

            const updatedUser = await UserModel.updateUser(userId, updateData);

            return res.status(200).json({
                success: true,
                message: "User updated",
                data: updatedUser
            });

        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message,
                data: null
            });
        }
    }



    static async deleteUser(req, res) {
        try {
            const userId = req.user_id;

            await UserModel.deleteUser(userId);

            return res.status(200).json({
                success: true,
                message: "User deleted",
                data: null
            });

        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message,
                data: null
            });
        }
    }
}

export default UserController;
