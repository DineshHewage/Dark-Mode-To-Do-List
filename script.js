const userInput = document.getElementById("userInput");
const addBtn = document.getElementById("addButton");
const emptyUserInpt = document.getElementById("errMsgEmty");
const taskListEl = document.getElementById("taskList");

// Load any previously savesd tasks or start with an empty array.
const taskList = JSON.parse(localStorage.getItem("tasks")) || [];

// Show all tasks those were saved in local-storage when the page load.
renderTsk();

//add a new task when the user click the add button.
addBtn.addEventListener("click", addTask);

//add a new task when user press the Enterkey
userInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});

//add a new task
function addTask() {
  // Take the value part of the user-input
  const userInTask = userInput.value.trim();

  // User-input validation
  if (userInTask === "") {
    emptyUserInpt.textContent = "Please enter a task";
    return;
  }

  // Clear previous errors for empty input
  emptyUserInpt.textContent = "";

  // Create a new task object
  const newTask = {
    id: Date.now(),
    text: userInTask,
    completed: false,
  };

  // Put the user-input to the taskList array
  taskList.push(newTask);

  // Save the updated taskList array in the local-storage
  saveTsks();

  // Show the in put in the page
  renderTsk();

  // Claer the input after showing and saving the new task
  userInput.value = "";

  // Put the cursor back inside the input.
  userInput.focus();
}

// Show the tasks on the page
function renderTsk() {
  // Clear out what ever is currently shown in taskListEl.
  taskListEl.innerHTML = "";

  taskList.forEach((task) => {
    // Create new li Element for each task in the taskList array.
    const li = document.createElement("li");

    // Set data of a task to newly created li Element.
    li.dataset.id = task.id;

    const span = document.createElement("span");
    span.textContent = task.text;
    li.appendChild(span);

    // Apply completed CSS class
    if (task.completed) {
      li.classList.add("completed");
    }

    // Create new Remove button for each task in the taskList array.
    const delBtn = document.createElement("button");
    delBtn.textContent = "Remove";
    delBtn.classList.add("remove");
    delBtn.addEventListener("click", (event) => {
      event.stopPropagation(); // ← prevents the click reaching the <li>
      removeTsk(task.id);
    });
    li.appendChild(delBtn);

    // Once lick toggling the status of the task
    li.addEventListener("click", () => {
      toggleComplted(task.id);
    });

    // Add the task to unordered list.
    taskListEl.appendChild(li);
  });
}

// Fip the task's compltred status
function toggleComplted(id) {
  const clickedTskObj = taskList.find((t) => t.id === id); // find() - return the actual object that matched
  clickedTskObj.completed = !clickedTskObj.completed;
  saveTsks();
  renderTsk();
}

function removeTsk(id) {
  const index = taskList.findIndex((task) => task.id === id); // findIndex() - returns the position number (index) of the match
  taskList.splice(index, 1);
  saveTsks();
  renderTsk();
}

// Save the updated taskList array in the local-storage
function saveTsks() {
  localStorage.setItem("tasks", JSON.stringify(taskList));
}

/**
 * .find() is a built-in array method. It searches through an array, one item at a time, looking for the first item that matches a condition * you give it — and as soon as it finds a match, it stops searching and gives you back that one item (not an array, just the single matching * item itself).
 * Result: task becomes { id: 2, text: "Walk dog", completed: false } — the actual object from inside the array, found by matching its id.
 *
 * querySelector is a method available on the document object, or on any individual element. It searches through HTML for the first element
 * that matches a CSS selector you give it, and returns that actual element. If nothing matches, it returns null.// in other words, search
 * using this CSS selector pattern, and give me the first match.
 * document.querySelector("h1"); - Finds the first <h1> element on the entire page.
 * document.querySelector("#userInput");-Finds the element with id="userInput"
 * document.querySelector(".taskText"); - Finds the first element that has the class taskText (. means "by class")
 * querySelector → returns the first match only, or null if none found
 * querySelectorAll → returns all matches, as a list (technically a NodeList) you can loop over with .forEach()
 *
 * JSON.parse revers what JSON.stringify did, in the saveTsks() function.
 * localStorage.getItem() returns null, if it can nnot find anything in the localstorage.
 * Always taskList should be an array that's why ||[] exists in the code.
 *
 *------splice VS filter
 * splice — reaches INSIDE the existing array and removes the item
 * The array itself (the box) is still the same one
 * taskList.splice(index, 1);  // ✅ works with const
 * filter — creates a BRAND NEW array, then tries to
 * make taskList point at that new array
 * taskList = taskList.filter((t) => t.id !== id);  // ❌ crashes with const
 */
