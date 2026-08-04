// ==========================================
// StudySync AI - Notes Manager
// ==========================================

// Load Notes
let notes = JSON.parse(localStorage.getItem("notes")) || [];

// Elements
const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");
const addNote = document.getElementById("addNote");
const notesList = document.getElementById("notesList");
const searchNote = document.getElementById("searchNote");

// Save Notes
function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

// Render Notes
function renderNotes() {

    if (!notesList) return;

    notesList.innerHTML = "";

    let filtered = [...notes];

    if (searchNote && searchNote.value.trim() !== "") {

        filtered = filtered.filter(note =>
            note.title.toLowerCase().includes(searchNote.value.toLowerCase()) ||
            note.content.toLowerCase().includes(searchNote.value.toLowerCase())
        );

    }

    if (filtered.length === 0) {

        notesList.innerHTML = `
            <div class="empty-task">
                <h3>No Notes Found</h3>
                <p>Create your first study note.</p>
            </div>
        `;

        return;

    }

    filtered.forEach((note) => {

        const index = notes.indexOf(note);

        notesList.innerHTML += `

        <div class="task-card">

            <div class="task-info">

                <h3>${note.title}</h3>

                <p>${note.content}</p>

            </div>

            <div class="task-actions">

                <button
                    class="edit-btn"
                    onclick="editNote(${index})">

                    Edit

                </button>

                <button
                    class="delete-btn"
                    onclick="deleteNote(${index})">

                    Delete

                </button>

            </div>

        </div>

        `;

    });

}

// Add Note
if (addNote) {

    addNote.addEventListener("click", () => {

        if (
            noteTitle.value.trim() === "" ||
            noteContent.value.trim() === ""
        ) {

            alert("Enter note title and content.");

            return;

        }

        notes.push({

            title: noteTitle.value.trim(),

            content: noteContent.value.trim()

        });

        saveNotes();

        renderNotes();

        noteTitle.value = "";

        noteContent.value = "";

    });

}

// Edit Note
function editNote(index) {

    const title = prompt("Edit Title", notes[index].title);

    if (title === null) return;

    const content = prompt("Edit Note", notes[index].content);

    if (content === null) return;

    notes[index].title = title;

    notes[index].content = content;

    saveNotes();

    renderNotes();

}

// Delete Note
function deleteNote(index) {

    if (!confirm("Delete this note?")) return;

    notes.splice(index, 1);

    saveNotes();

    renderNotes();

}

// Search
if (searchNote) {

    searchNote.addEventListener("keyup", renderNotes);

}

// Initial Load
renderNotes();