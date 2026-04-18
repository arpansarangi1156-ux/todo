const express=require("express");
const fs=require("fs");
const path=require("path");

const app=express();
app.use(express.json());

app.use(express.static(path.join(__dirname,"../front")));

const FILE=path.join(__dirname,"data.json");
function readData(){
    try{
        return JSON.parse(fs.readFileSync(FILE));
    }
    catch{
        return [];
    }
};


app.get("/todos",(req,res)=>{
    let data=[];
    try{
        data=JSON.parse(fs.readFileSync(FILE));
    }
    catch{
        data=[];
    }
    res.json(data);
});


app.post("/todos",(req,res)=>{

   let data=[];
   try{
    data=JSON.parse(fs.readFileSync(FILE));
   }
   catch{
    data=[];
   }
   const newTask={
    id:Date.now(),
    text:req.body.text,
    date:req.body.date,
    completed:false
    };
    data.push(newTask);
    fs.writeFileSync(FILE,JSON.stringify(data,null,2));
    res.json({message:"Task added"});
});


app.post("/todos/:id",(req,res)=>{

    let data=readData();
    data=data.filter(task=> task.id!=req.params.id);
    console.log(req.params.id);
    fs.writeFileSync(FILE,JSON.stringify(data,null,2));
    res.json({message:"Deleted"});
});

app.put("/todos/:id",(req,res)=>{
    let data=readData();

    data=data.map(task=>{
       if (task.id == req.params.id) {
            return {
                ...task,
                completed: !task.completed
            };
        } return task;
    });


    fs.writeFileSync(FILE,JSON.stringify(data,null,2));
    res.json({message:"Updated"});
})


app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"../front/index.html"));
});


app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});
