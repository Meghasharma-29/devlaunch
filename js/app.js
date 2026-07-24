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

// Get the Total Tasks counter
const totalTask = document.getElementById("totalTask");

// Get the Completed Tasks counter
const completedTask = document.getElementById("completedTask");

// Get the Pending Tasks counter
const pendingTask = document.getElementById("pendingTask");


// Get the Sort A-Z button
const sortAscBtn = document.getElementById("sortAscBtn");

// Get the Sort Z-A button
const sortDescBtn = document.getElementById("sortDescBtn");

// Get the "All" button
const allTaskBtn = document.getElementById("allTaskBtn");

// Get the "Completed" button
const completedTaskBtn = document.getElementById("completedTaskBtn");

// Get the "Pending" button
const pendingTaskBtn = document.getElementById("pendingTaskBtn");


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

// Run sortAscending() when the Sort A-Z button is clicked.
sortAscBtn.addEventListener("click", sortAscending);

// Run sortDescending() when the Sort Z-A button is clicked.
sortDescBtn.addEventListener("click", sortDescending);

// Show all tasks when the All button is clicked.
allTaskBtn.addEventListener("click", showAllTasks);

// Show only completed tasks.
completedTaskBtn.addEventListener("click", showCompletedTasks);

// Show only pending tasks.
pendingTaskBtn.addEventListener("click", showPendingTasks);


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

  // Save the new task into the tasks array.
  tasks.push(task);

  // Save the updated tasks in Local Storage.
  saveTasks();

  // Show the updated task list.
  renderTask(tasks);

  // Update Total, Completed and Pending count.
  updateCounter();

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

  // Remove the task from the array.
  tasks = tasks.filter(function (task) {

    return task.id !== id;

  });

  // Save updated tasks.
  saveTasks();

  // Show updated tasks.
  renderTask(tasks);

  // Update the counters.
  updateCounter();

}

// =============================
// Edit Task
// =============================

function editTask(id) {

  const task = tasks.find(function (task) {
    return task.id === id;
  });

  // Update the task title.
  input.value = task.title;

  // Save changes.
  saveTasks();

  // Show updated task list.
  renderTask(tasks);

  // Update the counters.
  updateCounter();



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

  // Save changes.
  saveTasks();

  // Show updated tasks.
  renderTask(tasks);

  // Update counters because Completed/Pending changed.
  updateCounter();
}

// =============================
// save Task
// =============================

// =====================================
// Function: saveTasks()
// Purpose:
// Save the current tasks array into Local Storage.
// Local Storage can only store strings,
// so we convert the array into a JSON string first.
// =====================================

function saveTasks() {

  // Convert the tasks array into a string
  // and save it in Local Storage with the key "tasks".
  localStorage.setItem("tasks", JSON.stringify(tasks));

}

// =============================
// load Task
// =============================

// =====================================
// Function: loadTasks()
// Purpose:
// Load the saved tasks from Local Storage
// when the website opens or refreshes.
// =====================================

function loadTasks() {

  // Get the saved string from Local Storage.
  const savedTasks = localStorage.getItem("tasks");

  // Check whether any tasks exist in Local Storage.
  // If there are no saved tasks, do nothing.
  if (savedTasks) {

    // Convert the JSON string back into an array.
    // Then add all those tasks into our tasks array.
    tasks.push(...JSON.parse(savedTasks));

    // The tasks are now inside the array,
    // but the webpage is still empty.
    // So display all the tasks on the screen.
    renderTask(tasks);

    // The tasks are loaded successfully.
    // Now update Total, Completed and Pending counters.
    updateCounter();

  }

}

// Run this function once when the webpage loads.
// It restores the user's previously saved tasks.
loadTasks();


// =============================
// search Task
// =============================

function searchTask() {

  // Read what the user typed
  const searchText = searchInput.value.toLowerCase();

  // Keep only matching tasks
  const filteredTasks = tasks.filter(function (task) {

    return task.title.toLowerCase().includes(searchText);

  });

  // Show only matching tasks
  renderTask(filteredTasks);

}


// =====================================
// Function: updateCounter()
// Purpose:
// Update Total, Completed and Pending
// task count on the webpage.
// =====================================

function updateCounter() {

    // Count how many tasks are stored in the tasks array.
    const total = tasks.length;

    // Start the completed counter from 0.
    // We'll increase it whenever we find a completed task.
    let completed = 0;

    // Start the pending counter from 0.
    // We'll increase it whenever we find a pending task.
    let pending = 0;

    // Check every task one by one.
    tasks.forEach(function (task) {

        // If the task is completed,
        // increase the completed counter.
        if (task.completed) {

            completed++;

        }

        // Otherwise,
        // increase the pending counter.
        else {

            pending++;

        }

    });

    // Show the total number of tasks.
    totalTask.textContent = total;

    // Show the number of completed tasks.
    completedTask.textContent = completed;

    // Show the number of pending tasks.
    pendingTask.textContent = pending;

}


// =====================================
// Function: sortAscending()
// Purpose:
// Sort all task titles alphabetically
// from A to Z.
// =====================================

function sortAscending() {

    // Compare every task title alphabetically.
    // JavaScript rearranges the array automatically.
    tasks.sort(function (a, b) {

        return a.title.localeCompare(b.title);

    });

    // Save the new order.
    saveTasks();

    // Show the updated order on the webpage.
    renderTask(tasks);

}

// =====================================
// Function: sortDescending()
// Purpose:
// Sort all task titles alphabetically
// from Z to A.
// =====================================

function sortDescending() {

    // Compare every task title in reverse order.
    // JavaScript rearranges the array from Z to A.
    tasks.sort(function (a, b) {

        return b.title.localeCompare(a.title);

    });

    // Save the new order in Local Storage.
    saveTasks();

    // Show the updated order on the webpage.
    renderTask(tasks);

}


// =====================================
// Function: showCompletedTasks()
// Purpose:
// Show only the tasks that have been
// marked as completed.
// =====================================

function showCompletedTasks() {

    // Create a new array that contains
    // only the completed tasks.
    const completedTasks = tasks.filter(function(task){

        // Keep only the tasks where
        // completed is true.
        return task.completed;

    });

    // Show only the completed tasks
    // on the webpage.
 renderTask(completedTasks);

}



// =====================================
// Function: showPendingTasks()
// Purpose:
// Show only the tasks that have been
// marked as penidng.
// =====================================

function showPendingTasks() {

    // Create a new array that contains
    // only the completed tasks.
    const pendingTasks = tasks.filter(function(task){

        // Keep only the tasks where
        // completed is false.
          return !task.completed;



    });

    // Show only the completed tasks
    // on the webpage.
    renderTask(pendingTasks);

}

// =====================================
// Function: showAllTasks()
// Purpose:
// Show all the tasks on the webpage.
// =====================================

function showAllTasks() {

    // Show every task stored in the tasks array.
    renderTask(tasks);

}
