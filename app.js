const express = require('express');
const app = express();

app.use(express.json());

const zooRoutes = require('./routes/zoo');

app.use('/zoo', zooRoutes);

const errorHandler = require('./middlewares/errorHandler');

const port = 3000;

app.listen(port, () => { 
    console.log(`Servidor en ejecución en el puerto ${port}`)
})