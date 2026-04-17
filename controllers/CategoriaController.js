import Categoria from "../models/Categoria.js";

class CategoriaController {

  async store(req, res) {
    try {
      const categoria = await Categoria.create(req.body);
      return res.status(201).json(categoria);
    } catch (error) {
      return res.status(400).json({ 
        error: "Erro ao criar categoria", 
        details: error.message 
      });
    }
  }

  async index(req, res) {
    try {
      const categorias = await Categoria.findAll({
        include: [{ model: Produto, as: 'produtos' }]
      });

      if (categorias.length === 0) {
        return res.status(404).json({ error: "Nenhuma categoria encontrada" });
      }
      return res.status(200).json(categorias);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async show(req, res) {
    try {
      const { id } = req.params;
      const categoria = await Categoria.findByPk(id, {
        include: [{ model: Produto, as: 'produtos' }]
      });

      if (!categoria) {
        return res.status(404).json({ error: "Categoria não encontrada" });
      }
      return res.status(200).json(categoria);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const categoria = await Categoria.findByPk(id);
      if (!categoria) {
        return res.status(404).json({ error: "Categoria não encontrada" });
      }
      await categoria.update(req.body);
      return res.status(200).json(categoria);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }


  async destroy(req, res) {
    try {
      const { id } = req.params;
      const categoria = await Categoria.findByPk(id);
      if (!categoria) {
        return res.status(404).json({ error: "Categoria não encontrada" });
      }
      await categoria.destroy();
      return res.status(200).json({ message: "Categoria excluída com sucesso" });
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async restore(req, res) {
    try {
      const { id } = req.params;
      const categoria = await Categoria.findByPk(id, { paranoid: false });
      if (!categoria) {
        return res.status(404).json({ error: "Categoria não encontrada" });
      }
      await categoria.restore();
      return res.status(200).json({ message: "Categoria restaurada com sucesso" });
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }
}

export default new CategoriaController();