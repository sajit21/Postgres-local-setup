import express from "express"
import dotenv from "dotenv"
import cors from "cors"
dotenv.config()
import pool from  "./config/db.js"
import clientRoutes from "./routes/task.routes.js"
import { query } from "./config/db.js"

const app=express()
const port =process.env.PORT || 5000;


app.use(express.json())
app.use(cors);
app.use("/api/client",clientRoutes)

const createTable = async () => {
  await query(`
    CREATE TABLE IF NOT EXISTS client_tb (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(100) UNIQUE NOT NULL,
      job VARCHAR(50),
      rate NUMERIC(10,2) DEFAULT 100.00,
      isActive BOOLEAN DEFAULT TRUE
    );
  `);
  console.log("Table created");
};


app.listen(port,async()=>{
    try {
        await createTable();
         console.log(`server is runnih on ${port}`)
    } catch (error) {
        console.log("something went wrong while connecting ")
        
    }
   
})