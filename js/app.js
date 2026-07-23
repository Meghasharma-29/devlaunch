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

// Get the search input field
const searchInput = document.getElementById("searchInput");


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

// when user types text
searchInput.addEventListener("input", searchTask);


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

    renderTask(tasks);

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

  saveTasks()

  renderTask(tasks);

  input.value = "";

}


// =============================
// Render Tasks
// =============================

function renderTask(taskArray) {

    // Remove all existing tasks from the screen.
    // This prevents duplicate tasks from appearing.
    taskList.innerHTML = "";

    // Loop through every task stored in the array.
    taskArray.forEach(function (task) {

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

  saveTasks()

  // Draw updated list
  renderTask(tasks);

}

// =============================
// Edit Task
// =============================

function editTask(id) {

  const task = tasks.find(function (task) {
    return task.id === id;
  });

  input.value = task.title;

  saveTasks()

  editingTaskId = id;



}

// =============================
// update Task
// =============================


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

    saveTasks()

    // Draw updated tasks.
    renderTask(tasks);

}

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}


function loadTasks() {

    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {

        tasks.push(...JSON.parse(savedTasks));

        renderTask(tasks);

    }

}

loadTasks();


// =============================
// search Task
// =============================

function searchTask() {

    // Read what the user typed
    const searchText = searchInput.value.toLowerCase();

    // Keep only matching tasks
    const filteredTasks = tasks.filter(function(task){

        return task.title.toLowerCase().includes(searchText);

    });

    // Show only matching tasks
    renderTask(filteredTasks);

}







