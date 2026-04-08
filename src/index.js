import express from 'express';
import authRoutes from './routes/authRoutes.js'

const app = express();

const PORT = process.env.PORT || 3000;

//Midlewares
app.use(express.json())

//Rutas

app.use('/', authRoutes)
app.listen(PORT, () => {
  console.log(`Servidor rodando on port http://localhost:${PORT}`);
});