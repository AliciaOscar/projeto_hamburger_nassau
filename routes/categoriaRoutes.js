import { Router } from 'express';

import CategoriaController from  '../controllers/CategoriaController.js';

const router = Router();

router.get('/', CategoriaController.index);
router.get('/:id', CategoriaController.show);
router.post('/', CategoriaController.store);
router.put('/:id', CategoriaController.update);
router.delete('/:id', CategoriaController.destroy);
router.put('/restore/:id', CategoriaController.restore);

export default router;