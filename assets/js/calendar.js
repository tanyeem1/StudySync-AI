const calendarList = document.getElementById("calendarList");

const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderCalendar() {

    if (!calendarList) return;

    calendarList.innerHTML = "";

    const upcoming = tasks.filter(task => task.date);

    if (upcoming.length === 0) {

        calendarList.innerHTML = `
            <div class="empty-task">
                <h3>No Upcoming Schedule</h3>
            </div>
        `;

        return;

    }

    upcoming.forEach(task => {

        calendarList.innerHTML += `
            <div class="task-card">

                <div class="task-info">

                    <h3>${task.title}</h3>

                    <p>${task.date}</p>

                    <p>${task.priority}</p>

                </div>

            </div>
        `;

    });

}

renderCalendar();