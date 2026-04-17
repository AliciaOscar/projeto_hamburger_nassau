import { Router } from 'express';

import EntregaController from  '../controllers/EntregaController.js';

const router = Router();

router.get('/entregas', EntregaController.index);
router.get('/entregas/:id', EntregaController.show);
router.post('/entregas', EntregaController.store);
router.put('/entregas/:id', EntregaController.update);
router.delete('/entregas/:id', EntregaController.destroy);

export default router;