
const express = require("express");
const app = express();
const port = process.env.PORT || 3000;
app.use(express.static("frontend"));
app.use(express.json());

app.use(express.static("frontend"));

const users = [
    {
        id: 1,
        name: "John Doe",
        image: "john.png",
        gender: "Male"
    },
    {
        id: 2,
        name: "Jane",
        image: "jane.png",
        gender: "Female"
    }
];
var newId = 3;

app.get("/api/users", function(req, res) {

    if (users.length == 0) {
        return res.status(200).json({
            message: "0 User found"
        });
    }

    res.status(200).json(users);
});


app.get("/api/users/randomUser", function(req, res) {

    const randomIndex = Math.floor(Math.random() * users.length);

    return res.status(200).json(users[randomIndex]);
});


app.get("/api/users/:id", function(req, res) {

    var id = Number(req.params.id);

    var index = findIndex(id);

    if (index == -1) {
        return res.status(404).json({
            "msg": "User not found"
        });
    }

    return res.status(200).json(users[index]);
});

function findIndex(id) {
    for (var i = 0; i < users.length; i++) {
        if (users[i].id == id) {
            return i;
        }
    }
    return -1;
}




app.post("/api/users", function(req, res){
    if(!req.body.name ){


        return res.status(400).json({ "msg":"Name is required"})
        }
    if(!req.body.gender ){


        return res.status(400).json({ "msg":"Gender is required"})
        }
    if(!req.body.image ){


        return res.status(400).json({ "msg":"Image is required"})
        }
const newUser ={
    "id":newId++,
    "name": req.body.name,
    "gender": req.body.gender,
    "image": req.body.image
}
users.push(newUser);
return res.status(201).json({
    "msg":"successful",
    newUser
})
});


app.patch("/api/users/:id", function(req, res){
    var id = Number(req.params.id);
    var index = findIndex(id);
    if(index == -1){
        return res.status(404).json({
            "msg":"User not found"
        });
    }
    if(req.body.name){
        users[index].name = req.body.name;
    }
    if(req.body.gender){
        users[index].gender = req.body.gender;
    }
    if(req.body.image){
        users[index].image = req.body.image;
    }
    return res.status(200).json({
        "msg":"User updated successfully",
        "user": users[index]
    });
});

app.delete("/api/users/:id", function(req, res){
var id = Number(req.params.id);
var index = findIndex(id);

if(index == -1){
    return res.status(404).json({
        "msg":"User not found"
    });
}

users.splice(index, 1);

return res.status(200).json({
    "msg":"User deleted successfully"
});
});



app.listen(port, function() {
    console.log("Server is running on port: http://localhost:" + port);
});
