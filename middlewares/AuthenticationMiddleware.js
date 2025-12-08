import jwt from "jsonwebtoken";
import process from "node:process";

 class AuthenticationMiddleware
{

    static verifyAuth (req, res, next) {

        try {

            const authHeader = req.get("Authorization");

            if (!authHeader) {

                throw {message: "Authorization header missing"};

            }

            const token = authHeader.split(" ")[1] ?? "";

            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            if (!decoded.user_id) {

                throw { message: "Invalid token payload" };

            }

            req.user_id = decoded.user_id;

            next();

        } catch (err) {

            res.json({
              message: err.message,
              success: false,
              data: null,
              code: 400
            });

        }

    }

}

 export default AuthenticationMiddleware;
