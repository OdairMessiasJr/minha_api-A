const express = require('express');
const router = express.Router();
const clienteController = require('../controller/clienteController');

//rota para obter todos os clientes
router.get('/', clienteController.getAllClientes);
//rota para obter cliente por id
router.get('/:id', clienteController.getClienteById);
//rota para criar novo cliente
router.post('/', clienteController.createCliente);
//rota para atualizar cliente
router.put('/:id', clienteController.updateCliente);
// rota para deletar cliente
router.delete('/:id', clienteController.deleteCliente);

module.exports = router;