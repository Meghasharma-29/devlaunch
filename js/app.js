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

let editingTaskId = null;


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

  const taskText = input.value.trim();

  if (!taskText) return;

  // Editing existing task
  if (editingTaskId !== null) {

    const task = tasks.find(function (task) {
      return task.id === editingTaskId;
    });

    task.title = taskText;

    renderTask();

    input.value = "";

    editingTaskId = null;

    return;
  }

  // Create new task
  const task = {
    id: Date.now(),
    title: taskText,
    completed: false
  };

  tasks.push(task);

  renderTask();

  input.value = "";

}


// =============================
// Render Tasks
// =============================

function renderTask() {

    // Remove all existing tasks from the screen.
    // This prevents duplicate tasks from appearing.
    taskList.innerHTML = "";

    // Loop through every task stored in the array.
    tasks.forEach(function (task) {

        // Create one <li> element for this task.
        const li = document.createElement("li");

        // -----------------------------
        // Show task title
        // -----------------------------

        // If task is completed,
        // show a check mark before the title.
        if (task.completed) {

            li.textContent = "✔ " + task.title + " ";

        } else {

            li.textContent = task.title + " ";

        }

        // -----------------------------
        // Edit Button
        // -----------------------------

        const editBtn = document.createElement("button");

        editBtn.textContent = "Edit";

        // When Edit is clicked,
        // send this task's ID.
        editBtn.addEventListener("click", function () {

            editTask(task.id);

        });


        // -----------------------------
        // Delete Button
        // -----------------------------

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        // When Delete is clicked,
        // delete only this task.
        deleteBtn.addEventListener("click", function () {

            deleteTask(task.id);

        });


        // -----------------------------
        // Complete Button
        // -----------------------------

        const completeBtn = document.createElement("button");

        // If completed,
        // show Undo.
        // Otherwise show Complete.
        completeBtn.textContent = task.completed ? "Undo" : "Complete";

        // Toggle completed status
        completeBtn.addEventListener("click", function () {

            toggleComplete(task.id);

        });


        // -----------------------------
        // Add all buttons into LI
        // -----------------------------

        li.appendChild(editBtn);

        li.appendChild(deleteBtn);

        li.appendChild(completeBtn);


        // Finally show LI on the webpage.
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

// =============================
// Edit Task
// =============================

function editTask(id) {

  const task = tasks.find(function (task) {
    return task.id === id;
  });

  input.value = task.title;

  editingTaskId = id;



}


function toggleComplete(id) {

    // Find the task whose ID matches
    // the clicked button.
    const task = tasks.find(function (task) {

        return task.id === id;

    });

    // Reverse the completed value.
    // false → true
    // true → false
    task.completed = !task.completed;

    // Draw updated tasks.
    renderTask();

}