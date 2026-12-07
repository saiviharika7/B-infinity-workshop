const express= require("express");
const app=express();
const port=process.env.PORT || 3000;
app.use(express.static("frontend"));
const user = [
    {
        "id":1,
        "name": "John Doe",
        "image": "john.png",
        "gender": "Male"
    },
    {
        "id":2,
        "name": "Jane",
        "image": "jane.png",
        "gender": "Female"
    }
]

app.get("/api/user",function(req,res){
res.status(200).json(user);
});

app.listen(port,function(){
    console.log("server is running on port: http://localhost:"+port);
});