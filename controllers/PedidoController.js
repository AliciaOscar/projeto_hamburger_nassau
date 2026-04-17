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
      const pedidos = await Pedido.findAll({
        include: [
          { model: Entrega, as: 'entrega' },
          { model: AvaliacaoPedido, as: 'avaliacao' }
        ]
      });
      
      if (pedidos.length === 0) {
        return res.status(404).json({ error: "Não há pedidos cadastrados" });
      }
      
      return res.status(200).json(pedidos);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async show(req, res) {
    try {
      const { id } = req.params;
      const pedido = await Pedido.findByPk(id, {
        include: [
          { model: Entrega, as: 'entrega' },
          { model: AvaliacaoPedido, as: 'avaliacao' }
        ]
      });

      if (!pedido) {
        return res.status(404).json({ error: "Pedido não encontrado" });
      }
      return res.status(200).json(pedido);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }
}

export default new PedidoController();