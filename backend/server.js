import express from "express"
import dotenv from "dotenv"
import cors from "cors"
dotenv.config()
import pool from  "./config/db.js"

const app=express()
const port =process.env.PORT || 5000;


app.use(express.json())
app.use(cors);

app.listen(port,()=>{
    console.log(`server is runnih on ${port}`)
})