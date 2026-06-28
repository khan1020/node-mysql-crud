# Node.js MySQL CRUD

A practice project covering MySQL database operations with Node.js.
Built while learning backend development — each step is kept in the file
so you can see the full learning progression from a simple connection
all the way to pagination and aggregation.

---

## What's Covered

| Category | Operations |
|---|---|
| **Setup** | Create database, create table, add columns |
| **Create** | Insert one record, insert many at once |
| **Read** | Get all, filter by city, filter by salary, search by keyword |
| **Update** | Update by ID, update by name, update by city |
| **Delete** | Delete by ID, delete by city, clear table |
| **Sort** | ASC and DESC by salary |
| **Paginate** | LIMIT and OFFSET to get results page by page |
| **Aggregate** | COUNT per city, AVG salary, youngest and oldest person |

---

## Setup

### 1. Clone the repo
```bash
git clone https://github.com/YOUR-USERNAME/node-mysql-crud.git
cd node-mysql-crud
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create the database in MySQL
Open MySQL and run:
```sql
CREATE DATABASE crudPractice;
```

### 4. Update your credentials in index.js
```js
const con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",       // add your MySQL password here if you have one
    database: "crudPractice"
});
```

### 5. Run
```bash
node index.js
```

---

## How to Use

Everything is in `index.js`. Scroll to the bottom — there is a **USAGE EXAMPLES** section
with every function already written out and commented.

Just uncomment the one you want to try and run `node index.js`.

```js
// example — get all people in Chicago:
selectByCity("Chicago", function(err, rows) {
    if (err) throw err;
    console.table(rows);
});
```

---

## Project Structure

```
node-mysql-crud/
├── index.js      ← everything is here
├── package.json
├── .gitignore
└── README.md
```

---

## Dependencies

- [mysql](https://www.npmjs.com/package/mysql) — MySQL client for Node.js
