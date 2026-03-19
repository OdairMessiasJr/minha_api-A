const cliente = require('../models/cliente');
//controlador para obter dados dos clientes
exports.getAllClientes = (req, res) => {
    cliente.getAllClientes((err, clientes) =>{
        if(err){
            res.status(500).send(err);
        }else{
            res.json(clientes);
        
        }});
    };

    //controlador para obter clientes por id
    exports.getClienteById = (req, res) => {
    cliente.getClienteById(req.params.id, (err, result) => {
        if (err) {
            res.status(500).send(err);
        } else if (result) {
            res.json(result);
        } else {
            res.status(404).send({ message: 'Cliente não encontrado' });
        }
    });
};
        // criar novo cliente
        exports.createCliente = (req, res) => {
            cliente.createCliente(req.body, (err, result)=> {
                if(err){
                    res.status(500).send(err);
                }else{
                    res.status(201).json(result);
                }
            });
        }

        exports.updateCliente = (req, res) =>{
            cliente.updateCliente(req.params.id, req.body, (err, result)=> {
                if(err){
                    res.status(500).send(err);
                }else if(result.changes){
                    res.status(200).json(result)
                }else{
                    res.status(404).send({message: 'Cliente não encontrado'});
                }
            });
        }
       exports.deleteCliente = (req, res) => {
    // Removido o req.body que não existe na assinatura da função do model
    cliente.deleteCliente(req.params.id, (err, result) => { 
        if (err) {
            res.status(500).send(err);
        } else if (result.changes) {
            res.status(200).json({ message: 'Cliente deletado com sucesso' });
        } else {
            res.status(404).send({ message: 'Cliente não encontrado' });
        }
    });
};
