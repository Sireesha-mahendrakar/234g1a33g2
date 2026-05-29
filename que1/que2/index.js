const express=require("express")
const app=express();
app.get("/even",(req,res)=>{
    let nums=req.query.num;
    nums=nums.map(Number);
    let fil=nums.filter(x=>x%2==0);
    res.send(fil);
})
app.listen(3000,()=>{
    console.log("even nums");
})