import AvaliacaoPedido from "../models/AvaliacaoPedido.js";
import Pedido from "../models/Pedido.js";

class AvaliacaoPedidoController {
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

      const avaliacao = await AvaliacaoPedido.create({
        pedido_id,
        nota,
        comentario,
      });

      return res.status(201).json(avaliacao);
    } catch (error) {
        return res.status(400).json({ 
            error: "Erro ao processar avaliação",
            details: error.message 
          });
    }
  }
}
