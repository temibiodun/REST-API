import express from "express";
import cors from "cors";   
import dotenv from "dotenv";
import pool from "./config/db.js"
import userRoutes from"./routes/userRoutes.js";
import errorHandling from "./middlewares/errorHandler.js";
import createUserTable from "./data/createUserTable.js";



dotenv.config();

  
const app = express ();

app.use(express.json());
app.use(cors());

app.use("/api", userRoutes);

//Error handling middleware
app.use (errorHandling);

//create table before starting the server
createUserTable();



// test route
app.get("/", async(req, res) => {
    const result = await pool.query("SELECT current_database()");
    res.send(`The database name is : ${result.rows[0].current_database}`); 
}); 



 
const PORT = process.env.PORT || 6000;
app.listen(PORT, () =>console.log("server is running on port:", PORT));