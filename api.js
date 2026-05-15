//test for what
const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());

let users = [];

// CREATE
app.post("/users", (req, res) => {
    const user = {
        id: Date.now(),
        name: req.body.name
    };

    users.push(user);
    res.json(user);
});

// READ
app.get("/users", (req, res) => {
    res.json(users);
});

// UPDATE
app.put("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);

    users = users.map(user =>
        user.id === id
            ? { ...user, name: req.body.name }
            : user
    );

    res.json({
        message: "User updated"
    });
});

// DELETE function
app.delete("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);

    users = users.filter(user => user.id !== id);

    res.json({
        message: "User deleted"
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
