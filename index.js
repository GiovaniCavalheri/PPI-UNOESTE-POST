import express from 'express';

const SERVER = express(); 
const PORT = 3000; 

SERVER.use(express.urlencoded({ extended: true }));

// ==> rota inicial 
















SERVER.listen(PORT, () => {
  console.log(`Servidor express rodando na Porta: http://localhost:${PORT}/`);
});