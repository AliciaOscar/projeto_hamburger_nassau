import Pedido from "../models/Pedido.js";

class PedidoController {

  async store(req, res) {
    try {
      const pedido = await Pedido.create(req.body);
      return res.status(201).json(pedido);
    } catch (error) {
     
      return res.status(400).json({ 
        error: "Erro ao criar pedido", 
        details: error.message 
      });
    }
  }

  
  async index(req, res) {
    try {
      const pedidos = await Pedido.findAll();
      
      if (pedidos.length === 0) {
        return res.status(404).json({ error: "Não há pedidos cadastrados" });
      }
      
      return res.status(200).json(pedidos);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }
}

export default new PedidoController();