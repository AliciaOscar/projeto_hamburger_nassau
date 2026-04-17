import Produto from '../models/Produto.js';

class ProdutoController {

  async index(req, res) {
    try {
      const produtos = await Produto.findAll();
      return res.status(200).json(produtos);
    } catch (error) {
      return res.status(500).json({ erro: error.message });
    }
  }

  async show(req, res) {
    try {
      const { id } = req.params;
      const produto = await Produto.findByPk(id);
      if (!produto) {
        return res.status(404).json({ erro: 'Produto não encontrado' });
      }
      return res.status(200).json(produto);
    } catch (error) {
      return res.status(500).json({ erro: error.message });
    }
  }

  async store(req, res) {
    try {
      const produto = await Produto.create(req.body);
      return res.status(201).json(produto);
    } catch (error) {
      return res.status(400).json({ 
        erro: "Erro ao criar produto",
        details: error.message 
      });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const produto = await Produto.findByPk(id);
      if (!produto) {
        return res.status(404).json({ erro: 'Produto não encontrado' });
      }
      await produto.update(req.body);
      return res.status(200).json(produto);
    } catch (error) {
      return res.status(400).json({ erro: error.message });
    }
  }

  async destroy(req, res) {
    try {
      const { id } = req.params;
      const produto = await Produto.findByPk(id);
      if (!produto) {
        return res.status(404).json({ erro: 'Produto não encontrado' });
      }
      await produto.destroy();
      return res.status(204).send();
    } catch (error) {
      return res.status(500).json({ erro: error.message });
    }
  }
}

export default new ProdutoController();