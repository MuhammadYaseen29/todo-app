
// Getting HTML elements

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const trashList = document.getElementById("trashList");
const emptyTrashBtn = document.getElementById("emptyTrashBtn");


// Getting saved tasks from Local Storage

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let deletedTasks =
    JSON.parse(localStorage.getItem("deletedTasks")) || [];


// Save active tasks

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// Save deleted tasks

function saveTrash() {
    localStorage.setItem(
        "deletedTasks",
        JSON.stringify(deletedTasks)
    );
}


// Update Task Statistics

function updateStats() {

    totalTasks.textContent = tasks.length;

    let completed = tasks.filter(
        task => task.completed
    ).length;

    completedTasks.textContent = completed;

    pendingTasks.textContent = tasks.length - completed;
}


// Display Active Tasks

function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        // Checkbox

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        // Task Name

        const span = document.createElement("span");

        span.textContent = task.name;

        if (task.completed) {
            span.classList.add("completed");
        }

        // Mark task completed or pending

        checkbox.addEventListener("change", function () {

            tasks[index].completed = checkbox.checked;

            saveTasks();
            displayTasks();

        });

        // Edit Button

        const editBtn = document.createElement("button");

        editBtn.textContent = "Edit";
        editBtn.classList.add("edit-btn");

        editBtn.addEventListener("click", function () {

            let newTask = prompt("Edit your task:", task.name);

            if (newTask !== null && newTask.trim() !== "") {

                tasks[index].name = newTask.trim();

                saveTasks();
                displayTasks();

            }

        });

        // Delete Button

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete-btn");

        deleteBtn.addEventListener("click", function () {

            // Move task to Recently Deleted

            deletedTasks.push(tasks[index]);

            tasks.splice(index, 1);

            saveTasks();
            saveTrash();

            displayTasks();
            displayTrash();

        });

        // Adding elements to list

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });

    updateStats();
}


// Display Recently Deleted Tasks

function displayTrash() {

    trashList.innerHTML = "";

    deletedTasks.forEach((task, index) => {

        const li = document.createElement("li");

        const span = document.createElement("span");

        span.textContent = task.name;

        // Restore Button

        const restoreBtn = document.createElement("button");

        restoreBtn.textContent = "Restore";
        restoreBtn.classList.add("restore-btn");

        restoreBtn.addEventListener("click", function () {

            tasks.push(deletedTasks[index]);

            deletedTasks.splice(index, 1);

            saveTasks();
            saveTrash();

            displayTasks();
            displayTrash();

        });

        // Permanent Delete Button

        const permanentDeleteBtn = document.createElement("button");

        permanentDeleteBtn.textContent = "Delete Forever";

        permanentDeleteBtn.classList.add(
            "permanent-delete-btn"
        );

        permanentDeleteBtn.addEventListener("click", function () {

            if (confirm("Permanently delete this task?")) {

                deletedTasks.splice(index, 1);

                saveTrash();
                displayTrash();

            }

        });

        li.appendChild(span);
        li.appendChild(restoreBtn);
        li.appendChild(permanentDeleteBtn);

        trashList.appendChild(li);

    });

}


// Empty Entire Trash

emptyTrashBtn.addEventListener("click", function () {

    if (deletedTasks.length === 0) {
        alert("Trash is already empty!");
        return;
    }

    if (confirm("Are you sure you want to empty the trash?")) {

        deletedTasks = [];

        saveTrash();
        displayTrash();

    }

});


// Add New Task

function addTask() {

    const task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        name: task,
        completed: false
    });

    taskInput.value = "";

    saveTasks();
    displayTasks();

}


// Add Button Click

addBtn.addEventListener("click", addTask);


// Add Task by Pressing Enter

taskInput.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {
        addTask();
    }

});


// Display saved tasks when page loads

displayTasks();
displayTrash();
