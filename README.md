# 📚 Library CRUD API

This is a simple RESTful API developed using **Node.js** and **Express** to manage users and books within a library system. The application utilizes **JSON Web Tokens (JWT)** to secure most data manipulation routes.

---

## ✨ Key Features

* Complete **CRUD** (Create, Read, Update, Delete) functionality for **Users** and **Books**.
* User **Authentication** via **JWT**.
* Routes protected by an authentication middleware.

---

## 🔒 Authentication (JWT)

Most of the API routes are secured by the `AuthenticationMiddleware.verifyAuth` middleware.

To access protected routes, the user must first authenticate to receive a **JSON Web Token (JWT)**.

The token must be sent in the header of **all** subsequent protected requests, formatted as:


Authorization: Bearer <your_jwt_token>

| Method | Route | Description |
| :--- | :--- | :--- |
| `GET` | `/users/login/:user_id` | **Authenticates** the user and returns the JWT. |

---

## 🛣️ API Routes

The base address for all routes is defined by the `HTTP_PORT` environment variable (e.g., `http://localhost:3000`).

### 👤 User Routes (`UserController`)

| Method | Route | Protected? | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/users` | **No** | Creates a new user. (Allows for new sign-ups) |
| `GET` | `/users/:user_id` | Yes | Retrieves data for a specific user. |
| `PUT` | `/users/:user_id` | Yes | Updates a specific user's data. |
| `DELETE` | `/users/:user_id` | Yes | Deletes a specific user. |

### 📖 Book Routes (`BookController`)

| Method | Route | Protected? | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/books` | Yes | Retrieves a list of all books. |
| `GET` | `/books/:book_id` | Yes | Retrieves data for a specific book. |
| `POST` | `/books` | Yes | Creates a new book record. |
| `PUT` | `/books/:book_id` | Yes | Updates a specific book's data. |
| `DELETE` | `/books/:book_id` | Yes | Deletes a specific book record. |

---

## ⚙️ Configuration

### Environment Variables

The project uses the `dotenv` package and requires a **`.env`** file in the root directory with the following variables:

| Variable | Example | Description |
| :--- | :--- | :--- |
| `HTTP_PORT` | `3000` | The port on which the Express server will run. |
| `JWT_SECRET` | `a_strong_and_highly_secret_key` | The secret key used to sign and verify the JWT. **Keep this key secure!** |



