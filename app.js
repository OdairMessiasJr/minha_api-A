const express = require('express');
const app = express();
const port = 3000;
//middleware para ler o corpo das requisições em formato JSON
app.use(express.json());
//importando as rotas dos clientes
const clienteRoutes = require('./routes/clienteRoutes');
//usando as rotas dos clientes com o /clientes
app.use('/clientes', clienteRoutes);
//iniciando o servidor
app.listen(port,() => {
    console.log(`Servidor rodando em http://localhost:${port}`);
})