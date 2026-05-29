const express=require("express");
const app=express();
app.get("/numbers",(req,res)=>{
    let nums=req.query.num;
    nums=nums.map(Number);
    let unique=[...new Set(nums)];
    let result=unique.sort((a,b)=>a-b);
    res.send(result);
})
app.listen(3000,()=>{
    console.log("started");
})
