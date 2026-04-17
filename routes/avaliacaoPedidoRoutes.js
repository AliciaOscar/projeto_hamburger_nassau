import { Router } from 'express';

import AvaliacaoPedidoController from  '../controllers/AvaliacaoPedidoController.js';

const router = Router();

router.get('/avaliacoes', AvaliacaoPedidoController.index);
router.post('/pedidos/:pedido_id/avaliar', AvaliacaoPedidoController.store);
router.get('/pedidos/:pedido_id/avaliacao', AvaliacaoPedidoController.show);
router.put('/pedidos/:pedido_id/avaliacao', AvaliacaoPedidoController.update);
router.delete('/pedidos/:pedido_id/avaliacao', AvaliacaoPedidoController.destroy);

export default router;