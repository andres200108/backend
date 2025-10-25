import express from 'express';

const app = express();

app.get('/', (req, res) => {
  res.send('Servidor corriendo correctamente en el puerto 3000');
});

app.listen(3000, '0.0.0.0', () => {
  console.log('Servidor corriendo en el puerto 3000 🚀');
});


