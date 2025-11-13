const express = require("express");
const bodyParser= require(`body-parser`);
const path = require("path");
const pool = require("./db");

require("dotenv").config();

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(`public`));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/",async(req,res)=>{
	const result = await pool.query(`SELECT * FROM perfumes`)
	res.render("index", {perfumes: result.rows});
});

app.post("/search",async(req,res)=>{
	const {keyword} =req.body;
	const result = await pool . query(
		" SELECT * FROM parfumes WHERE LOWER(name) LIKE LOWER($1)" , [`%${keyword}%`]  );
	res.json( result.rows);
});

app.post("/add", async(req, res)=>{
	const {name, brand}=req.body;
	await pool.query("INSERT INTO add (name, brand) VALUES ($1, $2)" , [name, brand]

	);
	res.senStatus(200);
});



app.get("/showadd", async (req,res)=>{

const result= await pool.query("SELECT * FROM add");

res.json(result.rows);

});

app.listen(3000, ()=>console.log ("our Parfum Store Server running on http://localhost:3000"));
