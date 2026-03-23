import express from 'express';
import usersRouter from '../src/routes/users.js';

import dotenv from 'dotenv';
dotenv.config();

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hola, mundo UNICAES! ');
});

app.use('/users',usersRouter);

app.listen(process.env.PORT || 3000, () =>{
    console.log(`Servidor corriendo en http://localhost:${process.env.PORT || 3000}`);
});

