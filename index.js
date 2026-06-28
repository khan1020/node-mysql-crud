// index.js
// Node.js MySQL CRUD Practice
// Learning progression — each section below shows one concept at a time.
// The commented-out blocks are previous steps kept for reference.
// The active code at the bottom is the final cleaned-up version.


// ─────────────────────────────────────────────────────────────
// STEP 1: Connect to MySQL
// ─────────────────────────────────────────────────────────────

// const mysql = require("mysql")

// const con = mysql.createConnection({
//     host:"localhost",
//     user:"root",
//     password:""
// });

// con.connect(function(err){
//     if(err) throw err;
//
//     console.log("Connected");
// });


// ─────────────────────────────────────────────────────────────
// STEP 2: Create a Database
// ─────────────────────────────────────────────────────────────

// const mysql = require("mysql")

// const con = mysql.createConnection({
//     host:"localhost",
//     user:"root",
//     password:""
// });

// con.connect(function(err){
//     if(err) throw err;
//
//     console.log("Connected");
//     con.query("CREATE DATABASE crudPractice", function(err, result){
//         if(err) throw err;
//         console.log("Database created");
//     });
// });


// ─────────────────────────────────────────────────────────────
// STEP 3: Create a Table
// Each column has a type: INT for numbers, VARCHAR for text.
// AUTO_INCREMENT means MySQL automatically assigns the next ID.
// PRIMARY KEY means this column uniquely identifies each row.
// ─────────────────────────────────────────────────────────────

// const mysql = require("mysql")

// const con = mysql.createConnection({
//     host:"localhost",
//     user:"root",
//     password:"",
//     database:"crudPractice"
// });

// con.connect(function(err){
//     if(err) throw err;
//     console.log("Connected");
// });

// const sql = "CREATE TABLE crudPractice (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(255), age INT(3), city VARCHAR(255))";
// con.query(sql, function(err, result){
//     if(err) throw err;
//     console.log("Table created");
// });


// ─────────────────────────────────────────────────────────────
// STEP 4: Add a Column to Existing Table
// ALTER TABLE lets you change a table after it's already created.
// ─────────────────────────────────────────────────────────────

// const mysql = require("mysql")

// const con = mysql.createConnection({
//     host:"localhost",
//     user:"root",
//     password:"",
//     database:"crudPractice"
// });

// con.connect(function(err){
//     if(err) throw err;
//     console.log("Connected");
// });

// const sql = "ALTER TABLE crudPractice ADD COLUMN salary VARCHAR(10)";
// con.query(sql, function(err, result){
//     if(err) throw err;
//     console.log("Column added");
// });


// ─────────────────────────────────────────────────────────────
// STEP 5: Insert One Record
// VALUES takes the data in the same order as the column names.
// ─────────────────────────────────────────────────────────────

// const mysql = require("mysql")

// const con = mysql.createConnection({
//     host:"localhost",
//     user:"root",
//     password:"",
//     database:"crudPractice"
// });

// con.connect(function(err){
//     if(err) throw err;
//     console.log("Connected");
// });

// const sql = "INSERT INTO crudPractice (name, age, city, salary) VALUES ('John', 30, 'New York', '50000')";
// con.query(sql, function(err, result){
//     if(err) throw err;
//     console.log("1 record inserted");
// });


// ─────────────────────────────────────────────────────────────
// STEP 6: Insert Multiple Records at Once
// VALUES ? with [values] lets MySQL insert all rows in one query.
// This is faster than running INSERT five times separately.
// ─────────────────────────────────────────────────────────────

// const mysql = require("mysql")

// const con = mysql.createConnection({
//     host:"localhost",
//     user:"root",
//     password:"",
//     database:"crudPractice"
// });

// con.connect(function(err){
//     if(err) throw err;
//     console.log("Connected");
// });

// const sql = "INSERT INTO crudPractice (name, age, city, salary) VALUES ?";
// const values = [
//     ['John',     30, 'New York',     '50000'],
//     ['Alice',    28, 'Los Angeles',  '62000'],
//     ['Bob',      35, 'Chicago',      '55000'],
//     ['Charlie',  41, 'Houston',      '70000'],
//     ['Samantha', 27, 'Phoenix',      '58000']
// ];
// con.query(sql, [values], function(err, result){
//     if(err) throw err;
//     console.log("5 records inserted");
// });


// ─────────────────────────────────────────────────────────────
// STEP 7: Update a Record
// SET picks which column to change.
// WHERE makes sure only the matching row is updated.
// Without WHERE, every row in the table would be updated!
// ─────────────────────────────────────────────────────────────

// const mysql = require("mysql")

// const con = mysql.createConnection({
//     host:"localhost",
//     user:"root",
//     password:"",
//     database:"crudPractice"
// });

// con.connect(function(err){
//     if(err) throw err;
//     console.log("Connected");
// });

// const sql = "UPDATE crudPractice SET name = 'AFZAL KHAN' WHERE id = 1";
// con.query(sql, function(err, result){
//     if(err) throw err;
//     console.log("1 record updated");
// });


// ─────────────────────────────────────────────────────────────
// STEP 8: Delete a Record
// Again, WHERE is very important here.
// DELETE without WHERE removes every single row from the table.
// ─────────────────────────────────────────────────────────────

// const mysql = require("mysql")

// const con = mysql.createConnection({
//     host:"localhost",
//     user:"root",
//     password:"",
//     database:"crudPractice"
// });

// con.connect(function(err){
//     if(err) throw err;
//     console.log("Connected");
// });

// const sql = "DELETE FROM crudPractice WHERE age = 41";
// con.query(sql, function(err, result){
//     if(err) throw err;
//     console.log("1 record deleted");
// });


// ─────────────────────────────────────────────────────────────
//
//  FINAL VERSION
//  Everything above was practice. This is the cleaned-up version
//  with all operations organized into reusable functions.
//  Each function does one job and can be called whenever needed.
//
// ─────────────────────────────────────────────────────────────

const mysql = require("mysql");

// Create the connection — same as before but now we use it everywhere below
const con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "crudPractice"
});

con.connect(function(err) {
    if (err) throw err;
    console.log("Connected to MySQL database.");

    // Call any function below to try it out.
    // Example — find everyone whose name starts with A:
    selectByNamePattern("A%", function(err, results) {
        if (err) throw err;
        console.log("Results:", results);
        // closeConnection(); // uncomment when you are done
    });
});


// ─────────────────────────────────────────────────────────────
// HELPER: Run any SQL query
// All the functions below use this one internally.
// Having one central place to run queries means if something
// breaks, you only have to fix it here.
// ─────────────────────────────────────────────────────────────

function runQuery(sql, params, callback) {
    con.query(sql, params, function(err, results) {
        if (err) return callback(err);
        callback(null, results);
    });
}


// ─────────────────────────────────────────────────────────────
// SETUP FUNCTIONS
// Run these once to create your database and table.
// ─────────────────────────────────────────────────────────────

// Creates the database if it doesn't already exist
function createDatabase(dbName, callback) {
    runQuery(`CREATE DATABASE IF NOT EXISTS ${dbName}`, null, callback);
}

// Creates the crudPractice table with all columns
// IF NOT EXISTS means running this twice won't throw an error
function createTable(callback) {
    const sql = `
        CREATE TABLE IF NOT EXISTS crudPractice (
            id     INT AUTO_INCREMENT PRIMARY KEY,
            name   VARCHAR(255),
            age    INT(3),
            city   VARCHAR(255),
            salary VARCHAR(10)
        )
    `;
    runQuery(sql, null, callback);
}


// ─────────────────────────────────────────────────────────────
// CREATE — Insert rows into the table
// ─────────────────────────────────────────────────────────────

// Insert a single person
// person = [name, age, city, salary]
function insertOne(person, callback) {
    const sql = "INSERT INTO crudPractice (name, age, city, salary) VALUES (?, ?, ?, ?)";
    runQuery(sql, person, callback);
}

// Insert many people at once using a single query
// people = array of arrays: [["Alice", 28, "NY", "60000"], ...]
// This is much faster than calling insertOne() in a loop
function insertMany(people, callback) {
    const sql = "INSERT INTO crudPractice (name, age, city, salary) VALUES ?";
    runQuery(sql, [people], callback);
}


// ─────────────────────────────────────────────────────────────
// READ — Get rows from the table
// ─────────────────────────────────────────────────────────────

// Get every row from the table
function selectAll(callback) {
    runQuery("SELECT * FROM crudPractice", null, callback);
}

// Get rows where the name matches a pattern
// Use % as a wildcard: "A%" = starts with A, "%son" = ends with son
function selectByNamePattern(pattern, callback) {
    runQuery("SELECT * FROM crudPractice WHERE name LIKE ?", [pattern], callback);
}

// Get rows for a specific city
function selectByCity(city, callback) {
    runQuery("SELECT * FROM crudPractice WHERE city = ?", [city], callback);
}

// Get rows where salary is above a certain amount
// CAST converts the VARCHAR salary to a number so the comparison works correctly
function selectBySalaryAbove(minSalary, callback) {
    runQuery("SELECT * FROM crudPractice WHERE CAST(salary AS UNSIGNED) > ?", [minSalary], callback);
}

// Search both the name and city columns for a keyword
// % on both sides means the keyword can appear anywhere in the value
function searchByKeyword(keyword, callback) {
    const like = `%${keyword}%`;
    runQuery("SELECT * FROM crudPractice WHERE name LIKE ? OR city LIKE ?", [like, like], callback);
}

// Get all rows sorted by salary
// order should be "ASC" (lowest first) or "DESC" (highest first)
function selectSortedBySalary(order, callback) {
    const sql = `SELECT * FROM crudPractice ORDER BY CAST(salary AS UNSIGNED) ${order}`;
    runQuery(sql, null, callback);
}

// Get a page of results instead of all rows at once
// page 1 = first N rows, page 2 = next N rows, etc.
// LIMIT controls how many rows to return
// OFFSET controls how many rows to skip before starting
function selectPaginated(page, pageSize, callback) {
    const offset = (page - 1) * pageSize;
    runQuery("SELECT * FROM crudPractice ORDER BY id ASC LIMIT ? OFFSET ?", [pageSize, offset], callback);
}


// ─────────────────────────────────────────────────────────────
// AGGREGATE — Summary queries
// These return calculated results instead of raw rows.
// ─────────────────────────────────────────────────────────────

// Count how many people are in each city
// GROUP BY groups all rows with the same city value together
// COUNT(*) counts how many rows are in each group
function countByCity(callback) {
    runQuery("SELECT city, COUNT(*) AS total FROM crudPractice GROUP BY city", null, callback);
}

// Get the average salary per city
function avgSalaryByCity(callback) {
    const sql = "SELECT city, AVG(CAST(salary AS UNSIGNED)) AS avgSalary FROM crudPractice GROUP BY city";
    runQuery(sql, null, callback);
}

// Get the youngest person — MIN(age) finds the lowest age,
// then the outer query fetches whoever has that age
function selectYoungest(callback) {
    runQuery("SELECT * FROM crudPractice WHERE age = (SELECT MIN(age) FROM crudPractice)", null, callback);
}

// Get the oldest person — same idea as selectYoungest but MAX
function selectOldest(callback) {
    runQuery("SELECT * FROM crudPractice WHERE age = (SELECT MAX(age) FROM crudPractice)", null, callback);
}


// ─────────────────────────────────────────────────────────────
// UPDATE — Change existing rows
// Always use WHERE — without it every row in the table gets changed
// ─────────────────────────────────────────────────────────────

// Change a person's name by their ID
function updateNameById(id, newName, callback) {
    runQuery("UPDATE crudPractice SET name = ? WHERE id = ?", [newName, id], callback);
}

// Change a person's age by their name
function updateAgeByName(name, newAge, callback) {
    runQuery("UPDATE crudPractice SET age = ? WHERE name = ?", [newAge, name], callback);
}

// Change the salary for everyone in a specific city
function updateSalaryByCity(city, newSalary, callback) {
    runQuery("UPDATE crudPractice SET salary = ? WHERE city = ?", [newSalary, city], callback);
}


// ─────────────────────────────────────────────────────────────
// DELETE — Remove rows from the table
// Always use WHERE — without it every row gets deleted
// ─────────────────────────────────────────────────────────────

// Delete a single person by their ID
function deleteById(id, callback) {
    runQuery("DELETE FROM crudPractice WHERE id = ?", [id], callback);
}

// Delete everyone who lives in a specific city
function deleteByCity(city, callback) {
    runQuery("DELETE FROM crudPractice WHERE city = ?", [city], callback);
}

// Remove all rows from the table but keep the table itself
// AUTO_INCREMENT resets to 1 after this
function clearTable(callback) {
    runQuery("TRUNCATE TABLE crudPractice", null, callback);
}


// ─────────────────────────────────────────────────────────────
// CLOSE — Always close the connection when you are done
// ─────────────────────────────────────────────────────────────

function closeConnection() {
    con.end(function(err) {
        if (err) throw err;
        console.log("Connection closed.");
    });
}


// ─────────────────────────────────────────────────────────────
// SAMPLE DATA — Uncomment insertMany below to seed the table
// ─────────────────────────────────────────────────────────────

const samplePeople = [
    ["John",     30, "New York",    "50000"],
    ["Alice",    28, "Los Angeles", "62000"],
    ["Bob",      35, "Chicago",     "55000"],
    ["Charlie",  41, "Houston",     "70000"],
    ["Samantha", 27, "Phoenix",     "58000"],
];


// ─────────────────────────────────────────────────────────────
// USAGE EXAMPLES
// Uncomment whichever one you want to test and run: node index.js
// ─────────────────────────────────────────────────────────────

// -- Setup --
// createTable(function(err) {
//     if (err) throw err;
//     console.log("Table created");
// });

// -- Insert --
// insertMany(samplePeople, function(err, result) {
//     if (err) throw err;
//     console.log("Inserted", result.affectedRows, "rows");
// });

// insertOne(["Zara", 26, "Karachi", "45000"], function(err, result) {
//     if (err) throw err;
//     console.log("Inserted, new ID:", result.insertId);
// });

// -- Read --
// selectAll(function(err, rows) {
//     if (err) throw err;
//     console.table(rows);
// });

// selectByCity("Chicago", function(err, rows) {
//     if (err) throw err;
//     console.table(rows);
// });

// searchByKeyword("york", function(err, rows) {
//     if (err) throw err;
//     console.table(rows);
// });

// selectBySalaryAbove(55000, function(err, rows) {
//     if (err) throw err;
//     console.table(rows);
// });

// selectSortedBySalary("DESC", function(err, rows) {
//     if (err) throw err;
//     console.table(rows);
// });

// selectPaginated(1, 3, function(err, rows) {
//     if (err) throw err;
//     console.table(rows); // page 1, 3 rows
// });

// -- Aggregate --
// countByCity(function(err, rows) {
//     if (err) throw err;
//     console.table(rows);
// });

// avgSalaryByCity(function(err, rows) {
//     if (err) throw err;
//     console.table(rows);
// });

// selectYoungest(function(err, rows) {
//     if (err) throw err;
//     console.log("Youngest:", rows);
// });

// -- Update --
// updateNameById(1, "AFZAL KHAN", function(err, result) {
//     if (err) throw err;
//     console.log("Updated rows:", result.affectedRows);
// });

// updateSalaryByCity("Chicago", "70000", function(err, result) {
//     if (err) throw err;
//     console.log("Updated rows:", result.affectedRows);
// });

// -- Delete --
// deleteById(3, function(err, result) {
//     if (err) throw err;
//     console.log("Deleted rows:", result.affectedRows);
// });

// deleteByCity("Houston", function(err, result) {
//     if (err) throw err;
//     console.log("Deleted rows:", result.affectedRows);
// });

// -- Clear everything --
// clearTable(function(err) {
//     if (err) throw err;
//     console.log("Table cleared");
// });
