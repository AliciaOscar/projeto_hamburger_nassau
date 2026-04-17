import { Router } from 'express';

import PedidoController from  '../controllers/PedidoController.js';

const router = Router();

router.get('/', PedidoController.index);
router.get('/pedidos/:id', PedidoController.show);
router.post('/', PedidoController.store);


export default router;