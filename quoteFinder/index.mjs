import express from 'express';
import mysql from 'mysql2/promise';

const app = express();

app.set('view engine', 'ejs');
app.use(express.static('public'));

//for Express to get values using POST method
app.use(express.urlencoded({extended:true}));

//setting up database connection pool
const pool = mysql.createPool({
    host: "r4wkv4apxn9btls2.cbetxkdyhwsb.us-east-1.rds.amazonaws.com",
    user: "k0gl2pnbyh6zjdwj",
    password: "nw631zrqg9oj94pg",
    database: "hp2j259epyncpiun",
    connectionLimit: 10,
    waitForConnections: true
});
//const conn = await pool.getConnection();

//routes
app.get('/', async (req, res) => {
    let sqlA =  `SELECT firstName, lastName, authorId
                FROM q_authors`;
    const [authorRows] = await pool.query(sqlA);
    let sqlC =  `SELECT DISTINCT category
                FROM q_quotes`;
    const [categoryRows] = await pool.query(sqlC);
    res.render("index",{"authors":authorRows, "categories":categoryRows});
});

app.get('/searchByKeyword', async (req, res) => {
    let keyword = req.query.keyword;
    let sql =   `SELECT quote, authorId, firstName, lastName, likes
                FROM q_quotes
                NATURAL JOIN q_authors
                WHERE quote LIKE ?`;
    let sqlParams = [`%${keyword}%`];
    const [rows] = await pool.query(sql,sqlParams);
    res.render("results",{"quotes":rows});
});

app.get('/searchByAuthor', async (req, res) => {
    let userAuthorId = req.query.authorId;
    let sql =   `SELECT authorId, firstName, lastName, quote, likes
                FROM q_quotes
                NATURAL JOIN q_authors
                WHERE authorId = ?`;
    let sqlParams = [userAuthorId];
    const [rows] = await pool.query(sql,sqlParams);
    res.render("results",{"quotes":rows});
});

app.get('/searchByCategory', async (req, res) => {
    let userCategory = req.query.categories;
    let sql =   `SELECT authorId, firstName, lastName, quote, likes
                FROM q_quotes
                NATURAL JOIN q_authors
                WHERE category = ?`;
    let sqlParams = [userCategory];
    const [rows] = await pool.query(sql,sqlParams);
    res.render("results",{"quotes":rows});
});

app.get('/searchByLikes', async (req, res) => {
    let maxLikes= req.query.maxLikes;
    let minLikes= req.query.minLikes;
    let sql =   `SELECT authorId, firstName, lastName, quote, likes
                FROM q_quotes
                NATURAL JOIN q_authors
                WHERE likes BETWEEN ? and ?`;
    let sqlParams = [minLikes, maxLikes];
    const [rows] = await pool.query(sql,sqlParams);
    res.render("results",{"quotes":rows});
});

app.get('/api/author/:id', async (req, res) => {
    let authorId = req.params.id;
    let sql =   `SELECT *
                FROM q_authors
                WHERE authorId = ?`;
    const [rows] = await pool.query(sql,authorId);
    res.send(rows);
});

app.get("/dbTest", async(req, res) => {
   try {
        const [rows] = await pool.query("SELECT CURDATE()");
        res.send(rows);
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Database error");
    }
});//dbTest

app.listen(3000, ()=>{
    console.log("Express server running")
})