// ==========================================
// NOTEPLUS BACKEND - API REST
// ==========================================

const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Datos simulados en memoria
let notes = [];

// Ruta principal
app.get('/', (req, res) => {
    res.send('API de NOTEPLUS en funcionamiento 🚀');
});

// Obtener todas las notas
app.get('/notes', (req, res) => {
    res.json(notes);
});

// Agregar una nueva nota
app.post('/notes', (req, res) => {
    const { title, content } = req.body;
    if (!title || !content) {
        return res.status(400).json({ message: 'Faltan datos' });
    }
    const newNote = {
        id: Date.now(),
        title,
        content,
        createdAt: new Date().toLocaleString()
    };
    notes.push(newNote);
    res.json({ message: 'Nota agregada', note: newNote });
});

// Eliminar nota
app.delete('/notes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    notes = notes.filter(note => note.id !== id);
    res.json({ message: 'Nota eliminada correctamente' });
});

// Puerto de ejecución
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✅ Servidor NOTEPLUS corriendo en http://localhost:${PORT}`);
});
