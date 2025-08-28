'use strict';

const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const addTaskButton = document.getElementById('addTaskButton');

// Run when page loads
document.addEventListener("DOMContentLoaded", () => {
    loadTasks();

    // Add task on button click
    addTaskButton.addEventListener("click", addTask);

    // Add task on Enter key
    taskInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") addTask();
    });
});

const addTask = () => {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    const task = { id: Date.now(), text: taskText };

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    taskInput.value = "";
    renderTasks();
}

const loadTasks = () => {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.innerHTML = `
            <span>${task.text}</span>
            <button class="edit-btn" data-id="${task.id}">Edit</button>
            <button class="delete-btn" data-id="${task.id}">Delete</button>
        `;
        taskList.appendChild(li);
    });

    // Attach edit/delete handlers
    document.querySelectorAll(".edit-btn").forEach(btn =>
        btn.addEventListener("click", () => editTask(Number(btn.dataset.id)))
    );

    document.querySelectorAll(".delete-btn").forEach(btn =>
        btn.addEventListener("click", () => deleteTask(Number(btn.dataset.id)))
    );
}

const editTask = (taskId) => {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    const newText = prompt("Edit task:", task.text);
    if (newText === null || newText.trim() === "") return;

    task.text = newText.trim();
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

const deleteTask = (taskId) => {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter(t => t.id !== taskId);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

const renderTasks = () => {
    loadTasks();
}
