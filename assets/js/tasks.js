// ==========================================
// StudySync AI - Task Manager
// ==========================================
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
// ----------------------
// Elements
// ----------------------

const taskInput = document.getElementById("taskInput");
const priority = document.getElementById("priority");
const dueDate = document.getElementById("dueDate");
const addTask = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

const searchTask = document.getElementById("searchTask");
const filterTask = document.getElementById("filterTask");

// ----------------------
// Save Tasks
// ----------------------

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ----------------------
// Dashboard Statistics
// ----------------------

function updateDashboard() {

    const total = tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    const progress =
        total === 0
            ? 0
            : Math.round((completed / total) * 100);

    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("progress").textContent = progress + "%";

}

// ----------------------
// Render Tasks
// ----------------------

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = [...tasks];

    // Search

    if (searchTask && searchTask.value.trim() !== "") {

        filteredTasks = filteredTasks.filter(task =>
            task.title.toLowerCase().includes(searchTask.value.toLowerCase())
        );

    }

    // Filter

    if (filterTask) {

        if (filterTask.value === "completed") {

            filteredTasks = filteredTasks.filter(task => task.completed);

        }

        if (filterTask.value === "pending") {

            filteredTasks = filteredTasks.filter(task => !task.completed);

        }

    }

    // Empty State

    if (filteredTasks.length === 0) {

        taskList.innerHTML = `

        <div class="empty-task">

            <h3>No Tasks Found</h3>

            <p>Create a new task to begin.</p>

        </div>

        `;

        updateDashboard();

        return;

    }

    // Cards

    filteredTasks.forEach((task) => {

        const originalIndex = tasks.indexOf(task);

        taskList.innerHTML += `

        <div class="task-card ${task.completed ? "completed" : ""}">

            <div class="task-info">

                <h3>${task.title}</h3>

                <p>
                    <strong>Priority:</strong>
                    ${task.priority}
                </p>

                <p>
                    <strong>Due:</strong>
                    ${task.date || "No Due Date"}
                </p>

            </div>

            <div class="task-actions">

                <button
                    class="complete-btn"
                    onclick="completeTask(${originalIndex})">

                    ${task.completed ? "✓ Completed" : "Complete"}

                </button>

                <button
                    class="edit-btn"
                    onclick="editTask(${originalIndex})">

                    Edit

                </button>

                <button
                    class="delete-btn"
                    onclick="deleteTask(${originalIndex})">

                    Delete

                </button>

            </div>

        </div>

        `;

    });

    updateDashboard();

}

// ----------------------
// Add Task
// ----------------------

if (addTask) {

    addTask.addEventListener("click", () => {

        if (taskInput.value.trim() === "") {

            alert("Please enter a task.");

            return;

        }

        tasks.push({

            title: taskInput.value.trim(),

            priority: priority.value,

            date: dueDate.value,

            completed: false

        });

        saveTasks();

        renderTasks();

        taskInput.value = "";

        dueDate.value = "";

        priority.value = "High";

    });

}

// ----------------------
// Complete
// ----------------------

function completeTask(index) {

    tasks[index].completed = !tasks[index].completed;

    saveTasks();

    renderTasks();

}

// ----------------------
// Edit
// ----------------------

function editTask(index) {

    const newTitle = prompt(

        "Edit Task",

        tasks[index].title

    );

    if (newTitle === null) return;

    if (newTitle.trim() === "") return;

    tasks[index].title = newTitle.trim();

    saveTasks();

    renderTasks();

}

// ----------------------
// Delete
// ----------------------

function deleteTask(index) {

    if (!confirm("Delete this task?")) return;

    tasks.splice(index, 1);

    saveTasks();

    renderTasks();

}

// ----------------------
// Search
// ----------------------

if (searchTask) {

    searchTask.addEventListener("keyup", renderTasks);

}

// ----------------------
// Filter
// ----------------------

if (filterTask) {

    filterTask.addEventListener("change", renderTasks);

}

// ----------------------
// Initial Load
// ----------------------

renderTasks();