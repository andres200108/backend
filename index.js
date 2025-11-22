import express from 'express';


import indexRoutes from './routes/indexroutes.js';
import tasksRoutes from './routes/tasks.routes.js';


const app = express();

app.use(express.json());

// registrar rutas del archivo routes
app.use(indexRoutes);

app.use(tasksRoutes);

// Ruta principal
app.get('/', (req, res) => {
  res.send('Servidor funcionando correctamente 🚀');
});

app.listen(4000, '0.0.0.0', () => {
  console.log('Servidor corriendo en el puerto 4000 🚀');
});





