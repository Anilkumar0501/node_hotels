// const test=require("./testa.js")

import express from "express";
import privateRouter from './routes/private-routes.js';
import publicRouter from './routes/public-routes.js';
import './database/db.js'
const port=3000;


const app=express();


// const bodyparser=require("body-parser")
// import bodyparser from "body-parser";
// app.use(bodyparser.json());

app.use(express.json());








app.use(publicRouter)
app.use(privateRouter)

app.listen(port,()=>{
    console.log(`listing at port http://localhost:${port}`)
})
