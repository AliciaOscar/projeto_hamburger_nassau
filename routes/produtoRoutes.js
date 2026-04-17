import { Router } from 'express';

import ProdutoController from  '../controllers/ProdutoController.js';

const router = Router();

router.post('/', ProdutoController.store);
router.get('/', ProdutoController.index);
router.get('/:id', ProdutoController.show);
router.put('/:id', ProdutoController.update);
router.delete('/:id', ProdutoController.destroy);

export default router;