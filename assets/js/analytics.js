const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const total = tasks.length;
const completed = tasks.filter(task => task.completed).length;
const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

document.getElementById("totalTasks").textContent = total;
document.getElementById("completedTasks").textContent = completed;
document.getElementById("progress").textContent = progress + "%";