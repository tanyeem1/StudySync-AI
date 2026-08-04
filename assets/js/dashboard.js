// =====================================
// StudySync AI Dashboard
// =====================================

// ---------- LOGIN CHECK ----------

const isLoggedIn = localStorage.getItem("loggedIn");

if (isLoggedIn !== "true") {

    window.location.href = "login.html";

}

// ---------- USER ----------

const user = JSON.parse(localStorage.getItem("currentUser"));

const welcome = document.getElementById("welcome");

const profile = document.querySelector(".profile");

const profileName = document.getElementById("userName");

if(user){

    welcome.innerHTML = `Welcome Back, ${user.name} 👋`;

    profile.innerHTML = user.name.charAt(0).toUpperCase();

    if(profileName){

        profileName.innerHTML = user.name;

    }

}

// ---------- DASHBOARD STATS ----------

const totalTasks = tasks.length;

const completedTasks = tasks.filter(task => task.completed).length;

const progress = totalTasks === 0
?0
:Math.round((completedTasks/totalTasks)*100);

document.getElementById("totalTasks").innerHTML = totalTasks;

document.getElementById("completedTasks").innerHTML = completedTasks;

document.getElementById("progress").innerHTML = progress + "%";

// ---------- SIDEBAR ----------

const menuItems = document.querySelectorAll(".sidebar li");

menuItems.forEach(item=>{

    item.addEventListener("click",()=>{

        menuItems.forEach(i=>{

            i.classList.remove("active");

        });

        item.classList.add("active");

    });

});

// ---------- SEARCH ----------

const searchInput = document.querySelector(".search-box input");

searchInput.addEventListener("keyup",function(){

    console.log("Searching :",this.value);

});

// ---------- NOTIFICATION ----------

const notify = document.querySelector(".notify");

notify.addEventListener("click",()=>{

    alert("No new notifications.");

});

// ---------- LOGOUT ----------

const logoutBtn = document.querySelector(".logout-btn");

logoutBtn.addEventListener("click",()=>{

    localStorage.removeItem("loggedIn");

    window.location.href="login.html";

});


// ==========================
// MOBILE SIDEBAR
// ==========================

// ==========================
// MOBILE SIDEBAR
// ==========================

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.querySelector(".sidebar");
const overlay = document.getElementById("overlay");

// Open Sidebar

menuToggle.addEventListener("click",()=>{

sidebar.classList.add("active");

overlay.classList.add("active");

});

// Close Sidebar

overlay.addEventListener("click",()=>{

sidebar.classList.remove("active");

overlay.classList.remove("active");

});

// Close when clicking a menu item

document.querySelectorAll(".sidebar a").forEach(link=>{

link.addEventListener("click",()=>{

sidebar.classList.remove("active");

overlay.classList.remove("active");

});

});