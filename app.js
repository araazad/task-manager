const express = require('express');
const app = express();

app.use(express.json());

let tasks = [];

// GET all tasks
app.get('/tasks', (req, res) => {
    res.json(tasks);
});

// POST new task
app.post('/tasks', (req, res) => {
    const task = {
        id: Date.now(),
        name: req.body.name
    };
    tasks.push(task);
    res.status(201).json(task);
});

// DELETE task
app.delete('/tasks/:id', (req, res) => {
    tasks = tasks.filter(t => t.id != req.params.id);
    res.sendStatus(204);
});

// IMPORTANT: server must listen
app.listen(3000, () => {
    console.log('Server running on port 3000');
});