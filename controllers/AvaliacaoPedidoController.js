import AvaliacaoPedido from "../models/AvaliacaoPedido.js";
import Pedido from "../models/Pedido.js";

class AvaliacaoPedidoController {

    async index(req, res) {
      try {
        const avaliacoes = await AvaliacaoPedido.findAll({
          include: { model: Pedido, as: 'pedido' }
        });
        res.status(200).json(avaliacoes);
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
    }

    async show(req, res) {
      try {
        const { pedido_id } = req.params;
        const avaliacao = await AvaliacaoPedido.findByPk(pedido_id);
        if (!avaliacao) {
          return res.status(404).json({ error: "Avaliação não encontrada" });
        }
        res.status(200).json(avaliacao);
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
    }

    async store(req, res) {
      try {
        const { pedido_id } = req.params;
        const { nota, comentario } = req.body;
  
        const pedido = await Pedido.findByPk(pedido_id);
        if (!pedido) {
          return res.status(404).json({ error: "Pedido não encontrado" });
        }
  
        const isAvaliacaoExistente = await AvaliacaoPedido.findByPk(pedido_id);
        if (isAvaliacaoExistente) {
          return res.status(400).json({ error: "Este pedido já foi avaliado." });
        }
  
        const avaliacao = await AvaliacaoPedido.create({ pedido_id, nota, comentario });
        return res.status(201).json(avaliacao);
      } catch (error) {
        return res.status(400).json({ error: error.message });
      }
    }
  
    async update(req, res) {
      try {
        const { pedido_id } = req.params;
        const avaliacao = await AvaliacaoPedido.findByPk(pedido_id);
        
        if (!avaliacao) {
          return res.status(404).json({ error: "Avaliação não encontrada" });
        }
  
        await avaliacao.update(req.body);
        res.status(200).json(avaliacao);
      } catch (error) {
        res.status(400).json({ error: error.message });
      }
    }

    async destroy(req, res) {
      try {
        const { pedido_id } = req.params;
        const avaliacao = await AvaliacaoPedido.findByPk(pedido_id);
        
        if (!avaliacao) {
          return res.status(404).json({ error: "Avaliação não encontrada" });
        }
  
        await avaliacao.destroy();
        res.status(200).json({ message: "Avaliação removida com sucesso" });
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
    }
  }
  
  export default new AvaliacaoPedidoController();

