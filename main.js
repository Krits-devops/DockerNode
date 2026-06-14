const express = require('express')
const app = express();

const PORT = process.env.PORT || 8000;

app.get("/", (req,res)=>{
    return res.json({message : "Hey, I am nodejs in container"})
});

app.listen(PORT, ()=> console.log(`Server is running at PORT : ${PORT}`));


function add(a,b){
    return a+b;
}

function sub(a,b){
    return a-b;
}