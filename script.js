// =========================
// StudySync AI - Smart Task Manager
// =========================

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// ----------------------
// Load Tasks
// ----------------------

renderTasks();

if(addTaskBtn){

    addTaskBtn.addEventListener("click", addTask);

}

if(taskInput){

    taskInput.addEventListener("keypress",function(e){

        if(e.key==="Enter"){

            addTask();

        }

    });

}

// ----------------------
// Add Task
// ----------------------

function addTask(){

    const text=taskInput.value.trim();

    if(text===""){

        alert("Please enter a task.");

        return;

    }

    tasks.push({

        text:text,

        completed:false

    });

    saveTasks();

    renderTasks();

    taskInput.value="";

}

// ----------------------
// Render Tasks
// ----------------------

function renderTasks(){

    if(!taskList) return;

    taskList.innerHTML="";

    tasks.forEach((task,index)=>{

        const div=document.createElement("div");

        div.className="task-item";

        div.innerHTML=`

        <div>

        <input type="checkbox"
        ${task.completed ? "checked":""}
        onchange="toggleTask(${index})">

        <span style="
        ${task.completed ? "text-decoration:line-through;color:gray;" : ""}
        ">
        ${task.text}
        </span>

        </div>

        <button class="delete-btn"
        onclick="deleteTask(${index})">

        Delete

        </button>

        `;

        taskList.appendChild(div);

    });

    updateProgress();

}

// ----------------------
// Toggle
// ----------------------

function toggleTask(index){

    tasks[index].completed=!tasks[index].completed;

    saveTasks();

    renderTasks();

}

// ----------------------
// Delete
// ----------------------

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();

    renderTasks();

}

// ----------------------
// Save
// ----------------------

function saveTasks(){

    localStorage.setItem("tasks",JSON.stringify(tasks));

}

// ----------------------
// Progress
// ----------------------

function updateProgress(){

    const completed=tasks.filter(task=>task.completed).length;

    const percent=tasks.length===0
    ?0
    :Math.round((completed/tasks.length)*100);

    const fill=document.getElementById("progressFill");

    const text=document.getElementById("progressText");

    if(fill){

        fill.style.width=percent+"%";

    }

    if(text){

        text.innerText=percent+"% Completed";

    }

}