import express from "express";
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";
import path from "node:path";
import process from "node:process";
import AuthenticationMiddleware from "./middlewares/AuthenticationMiddleware.js";
import AuthController from "./controllers/AuthController.js";
import UserController from "./controllers/UserController.js";
import BookController from "./controllers/BookController.js";

 const __filename = fileURLToPath(import.meta.url);
 const __dirname = path.dirname(__filename);

 dotenv.config({path: __dirname + "/.env"});



 const app = express();

 const port = process.env.HTTP_PORT;




 app.post("/users", UserController.createUser);

 app.use(AuthenticationMiddleware.verifyAuth);

 app.get("/users/login/:user_id", AuthController.authenticate);
 app.get("/users/:user_id", UserController.getData);
 app.get("/books", BookController.getAll);
 app.get("/books/:book_id", BookController.getBook)

 app.post("/books", BookController.createBook);

 app.put("/users/:user_id", UserController.updateUser);
 app.put("/books/:book_id", BookController.updateBook);

 app.delete("/users/:user_id", UserController.deleteUser);
 app.delete("/books/:book_id", BookController.deleteBook);



 app.listen(port, () => {

     console.log(`Server running at port ${port}`);

 });
