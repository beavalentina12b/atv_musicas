require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Conexão com o banco
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});

db.connect(err => {
    if (err) {
        console.error('Erro ao conectar ao banco:', err);
        return;
    }
    console.log('Conectado ao banco de dados web_03tb!');
});

// ROTA 1: Cadastrar música (POST)
app.post('/musicas', (req, res) => {
    const { titulo, artista, genero } = req.body;
    
    // Altere 'musicas_seu_nome' para o nome exato da tabela que você criou
    const query = 'INSERT INTO musicas_bea32b (titulo, artista, genero) VALUES (?, ?, ?)';
    
    db.query(query, [titulo, artista, genero], (err, results) => {
        if (err) {
            console.error('Erro ao inserir:', err);
            return res.status(500).json({ error: 'Erro ao cadastrar música' });
        }
        res.status(201).json({ message: 'Música cadastrada com sucesso!', id: results.insertId });
    });
});

// ROTA 2: Listar músicas (GET)
app.get('/musicas', (req, res) => {
    // Altere 'musicas_seu_nome' para o nome exato da tabela
    const query = 'SELECT * FROM musicas_bea32b';
    
    db.query(query, (err, results) => {
        if (err) {
            console.error('Erro ao buscar:', err);
            return res.status(500).json({ error: 'Erro ao buscar músicas' });
        }
        res.status(200).json(results);
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em: http://localhost:${PORT}`);
});