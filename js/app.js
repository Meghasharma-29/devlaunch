// This file runs in the browser (because index.html loads it via <script src="./js/app.js">).
// It controls two things:
//  1) Dark/light theme toggle
//  2) A simple task list (add tasks to the page)

// 1) Grab references to HTML elements by their IDs.
const button = document.getElementById("themeBtn"); // The button that toggles theme
const heading = document.getElementById("heading"); // The <h1> text we update
const taskList = document.getElementById("taskList"); // The <ul> where tasks will appear
const input = document.getElementById("taskInput"); // The text input where user types a task
const taskButton = document.getElementById("addTaskBtn"); // The button that adds a task
const deleteButton = document.getElementById("deleteTaskBtn"); // The button that delete a task

// 2) Store tasks in memory.
//    Each task will be an object like: { id, title, completed }
const tasks = [];

// 3) Attach event listeners.
//    - When the theme button is clicked, run changeTheme.
//    - When the add-task button is clicked, run addTask.
button.addEventListener("click", changeTheme);
taskButton.addEventListener("click", addTask);
deleteButton.addEventListener("click", deleteTask);


// ------------------------------------------------------------
// Theme toggle
// ------------------------------------------------------------

function changeTheme() {
  // Toggle adds the class if it's missing, and removes it if it's present.
  document.body.classList.toggle("dark");

  // After toggling, check if the class is now present.
  if (document.body.classList.contains("dark")) {
    // If dark mode is enabled, update the heading text.
    heading.textContent = "Dark Mode Enabled 🌙";
  } else {
    // Otherwise, set it back to the default text.
    heading.textContent = "Welcome to DevLaunch";
  }
}

// ------------------------------------------------------------
// Add task + render task list
// ------------------------------------------------------------

function addTask() {
  // Read the current text the user typed.
  const taskText = input.value.trim();

  // If the input is empty, do nothing (prevents blank tasks).
  if (!taskText) return;

  // Create a task object.
  const task = {
    id: Date.now(), // unique-ish id based on current time
    title: taskText, // store what the user typed
    completed: false // not used yet, but keeps a useful structure
  };

  // Save the new task into our tasks array.
  tasks.push(task);

  // Re-draw the list on the page.
  renderTask();

  // Clear the input so the user can type the next task.
  input.value = "";
}

function renderTask() {
  // Clear the current list items from the <ul>.
  taskList.innerHTML = "";

  // Go through every task we have stored.
  tasks.forEach(function (task) {
    // Create a new list item <li> for this task.
    const li = document.createElement("li");

    // Put the task title inside the <li>.
    li.textContent = task.title;

    // Add the <li> to the <ul> in the page.
    taskList.appendChild(li);
  });
}



function deleteTask() {
  // Simple behavior: delete the most recently added task
  if (tasks.length === 0) return;

  tasks.pop();
  renderTask();
}


// -----------------code flowchart-------------

// When the button is clicked:

// Get the text from the input.
// Create a task object.
// Store it in the array.
// Call renderTasks().
// Clear the input box.
// Inside renderTasks():
// Remove all existing `// ` elements.
// Loop through the tasks array.
// Create one `// ` for each task.
// Set its text.
// Append it to the `// `

// --------------end--------------
