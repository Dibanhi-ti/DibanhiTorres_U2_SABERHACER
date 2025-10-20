// backend/app.js
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

let notes = [];

// Obtener todas las notas
app.get("/api/notes", (req, res) => {
  res.json(notes);
});

// Crear una nueva nota
app.post("/api/notes", (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ message: "Campos requeridos" });
  }

  const newNote = {
    id: Date.now(),
    title,
    content,
    createdAt: new Date().toLocaleString(),
  };

  notes.unshift(newNote);
  res.status(201).json(newNote);
});

// Eliminar una nota por ID
app.delete("/api/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  notes = notes.filter((note) => note.id !== id);
  res.json({ message: "Nota eliminada" });
});

app.listen(PORT, () => {
  console.log(`✅ Servidor backend corriendo en puerto ${PORT}`);
});
