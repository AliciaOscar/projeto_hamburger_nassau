import { Router } from 'express';

import PedidoController from  '../controllers/PedidoController.js';

const router = Router();

router.get('/', PedidoController.index);
router.post('/', PedidoController.store);

export default router;