
const express = require("express");
require("dotenv").config();

const bodyParser = require("body-parser");
const path = require("path");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("./db");
const verifyToken = require("./auth");
console.log("Server Starting...");

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// HOME 

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "register.html"));
});
app.get("/dashboard", verifyToken, (req, res) => {

    res.sendFile(path.join(__dirname, "dashboard.html"));

});




//  REGISTER 

app.post("/register", async (req, res) => {

    const { username, email, password } = req.body;

    // ✅ Add validation here
    if (!username || !email || !password) {
        return res.send("All fields are required");
    }

    if (password.length < 6) {
        return res.send("Password must be at least 6 characters");
    }

    try {

        const hashedPassword = await bcrypt.hash(password, 10);

        const sql =
            "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";

        db.query(
            sql,
            [username, email, hashedPassword],
            (err, result) => {

                if (err) {

                    console.log(err);

                    if (err.code === "ER_DUP_ENTRY") {
                        return res.send("Username or Email Already Exists");
                    }

                    return res.send("Registration Failed");
                }

                res.redirect("/login.html");
            }
        );

    } catch (error) {

        console.log(error);
        res.send("Registration Failed");

    }

});
// LOGIN 

app.post("/login", (req, res) => {

    const { username, password } = req.body;

    const sql = "SELECT * FROM users WHERE username=?";

    db.query(sql, [username], async (err, result) => {

        if (err) {
            console.log(err);
            return res.send("Login Failed");
        }

        if (result.length === 0) {
            return res.send("User Not Found");
        }

        const user = result[0];

        try {

            const match = await bcrypt.compare(
                password,
                user.password
            );

            if (!match) {
                return res.send("Invalid Password");
            }

            const token = jwt.sign(
    {
        id: user.id,
        username: user.username,
        email: user.email
    },
    process.env.JWT_SECRET,
    {
        expiresIn: "1h"
    }
);

            res.send(`
                <script>

                    localStorage.setItem("token","${token}");
                    localStorage.setItem("username","${user.username}");
                    localStorage.setItem("email","${user.email}");
                    localStorage.setItem("loginSuccess","true");

                    window.location.href="/dashboard.html";

                </script>
            `);

        } catch (error) {

            console.log(error);
            res.send("Login Failed");

        }

    });

});

//LOGOUT 

app.get("/logout", (req, res) => {
    res.redirect("/login.html");
});

// SERVER 

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
});