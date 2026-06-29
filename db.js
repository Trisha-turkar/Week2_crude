require("dotenv").config();
const mysql = require("mysql2");
console.log("DB File Loaded");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Trishaturkar@1707",
    database: "employee_management"
});

db.connect((err) => {
    if(err){
        console.log(err);
    }else{
        console.log("MySQL Connected");
    }
});

module.exports = db;