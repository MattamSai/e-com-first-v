import 'dotenv/config'
import { route } from './routes/route.js';
import express from 'express'

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }));



app.use(route)

app.get('/',(req,res)=>{
    res.send("Server is listenong")
})

app.listen(3000,()=>{
    console.log("started")
})