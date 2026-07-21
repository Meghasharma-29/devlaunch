// =============================
// Theme Toggle
// =============================

// Get the Theme button from HTML
const button = document.getElementById("themeBtn");

// Get the heading
const heading = document.getElementById("heading");

// Get the UL where tasks will be displayed
const taskList = document.getElementById("taskList");

// Get the input field
const input = document.getElementById("taskInput");

// Get the Add Task button
const taskButton = document.getElementById("addTaskBtn");


// Store all tasks inside an array
// We are using 'let' because filter() returns a new array.
let tasks = [];


// =============================
// Event Listeners
// =============================

// When Theme button is clicked
button.addEventListener("click", changeTheme);

// When Add Task button is clicked
taskButton.addEventListener("click", addTask);


// =============================
// Theme Function
// =============================

function changeTheme() {

    // Add or remove the dark class
    document.body.classList.toggle("dark");

    // Check whether dark mode is active
    if (document.body.classList.contains("dark")) {

        heading.textContent = "Dark Mode Enabled 🌙";

    } else {

        heading.textContent = "Welcome to DevLaunch";

    }

}


// =============================
// Add Task
// =============================

function addTask() {

    // Get text from input and remove extra spaces
    const taskText = input.value.trim();

    // Stop if input is empty
    if (!taskText) return;

    // Create one task object
    const task = {

        // Unique ID
        id: Date.now(),

        // Task title
        title: taskText,

        // We'll use this later
        completed: false

    };

    // Save object into array
    tasks.push(task);

    // Refresh UI
    renderTask();

    // Clear input
    input.value = "";

}


// =============================
// Render Tasks
// =============================

function renderTask() {

    // Remove all existing list items
    taskList.innerHTML = "";

    // Loop through every task
    tasks.forEach(function (task) {

        // Create one LI
        const li = document.createElement("li");

        // Show task title
        li.textContent = task.title + " ";

        // ------------------------
        // Create Delete Button
        // ------------------------

        // Create button
        const deleteBtn = document.createElement("button");

        // Text inside button
        deleteBtn.textContent = "Delete";

        // When clicked,
        // send current task ID
        deleteBtn.addEventListener("click", function () {

            deleteTask(task.id);

        });

        // Put button inside LI
        li.appendChild(deleteBtn);

        // Put LI inside UL
        taskList.appendChild(li);

    });

}


// =============================
// Delete Task
// =============================

function deleteTask(id) {

    // Create a new array
    // Keep only tasks
    // whose ID is NOT equal
    // to clicked task.

    tasks = tasks.filter(function (task) {

        return task.id !== id;

    });

    // Draw updated list
    renderTask();

}