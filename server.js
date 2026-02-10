import express from "express"
import sum from "./sum.js"

const app=express()
app.listen(8080,()=>{
    console.log("app is listening")
})

app.get("/",(req,res)=>{
    res.send("I am root")
})

app.get("/getsum/:a/:b",async(req,res)=>{
    const {a,b}=req.params
    const result = sum(parseInt(a), parseInt(b))
    res.send(`Sum is: ${result}`)
})