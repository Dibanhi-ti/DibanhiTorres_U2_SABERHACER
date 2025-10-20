const API_URL = "http://localhost:3000/api/notes";


const noteForm = document.getElementById("noteForm");
const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");
const notesList = document.getElementById("notesList");

noteForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = noteTitle.value.trim();
  const content = noteContent.value.trim();
  if (!title || !content) return alert("Completa todos los campos");

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, content }),
  });

  noteForm.reset();
  loadNotes();
});

async function loadNotes() {
  const res = await fetch(API_URL);
  const notes = await res.json();
  notesList.innerHTML = notes
    .map(
      (n) => `
      <div class="note">
        <h4>${n.title}</h4>
        <p>${n.content}</p>
        <small>${n.createdAt}</small>
        <button onclick="deleteNote(${n.id})">🗑️</button>
      </div>
    `
    )
    .join("");
}

async function deleteNote(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  loadNotes();
}

loadNotes();
