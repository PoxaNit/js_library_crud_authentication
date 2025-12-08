import jwt from "jsonwebtoken";
import process from "node:process";
import UserModel from "../models/UserModel.js";
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";
import path from "node:path";

 const __filename = fileURLToPath(import.meta.url);
 const __dirname = path.dirname(__filename);

 dotenv.config({path: __dirname + "/../.env"});


 class AuthController
{

    static authenticate (req, res) {

        try {

            const user = UserModel.getData(req.user_id);

            if (!user) {

                throw { message: "Invalid user id"};

            }

            const privateKey = process.env.JWT_SECRET;

            const token = jwt.sign({
                user_id: req.user_id
              },
              privateKey
            );

            const data = {
              token: token
            }

            res.status(200).json({
              message: "User authenticated!",
              success: true,
              data: data
            });

        } catch (err) {

            res.status(400).json({
              message: err.message,
              success: false,
              data: null
            });

        }

    }

}

 export default AuthController;
