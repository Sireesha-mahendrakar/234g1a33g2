const express=require("express");
const app=express();
app.get("/student",(req,res)=>{
    let name=req.query.name;
    let age=req.query.age;
    let roll=req.query.roll;
    let unique=[...new Set(name)];
    let result=roll.sort((a,b)=>a-b);
    res.send({
        names:unique,
        roll:result});

})
app.listen(3000,()=>{
    console.log("trying");
})