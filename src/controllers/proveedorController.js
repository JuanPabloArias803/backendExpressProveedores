const ProveedorModel = require("../models/proveedorModel.js")

const ProveedorController = {

  async createProveedor(req, res) {
    const { nombre, email, telefono, direccion } = req.body;
    if (!nombre || !email) {
      return res.status(400).json({ error: "Nombre y email son obligatorios" });
    }
    const { data, error } = await ProveedorModel.create({ nombre, email, telefono, direccion });
    if (error) {
      if (error.code === "23505") { // PostgreSQL unique_violation error code
        return res.status(409).json({ error: "El email ya está registrado" });
      }
      return res.status(500).json({ error: error.message });
    }
    res.status(201).json(data);
  },

  async getProveedores(req, res) {
    const { data, error } = await ProveedorModel.getAll();
    if (error) return res.status(500).json({ error: error.message });
    res.json(data);
  },

  async getProveedorById(req, res) {
    const { id } = req.params;
    const { data, error } = await ProveedorModel.getById(id);
    if (error || !data) {
      return res.status(404).json({ error: "Proveedor no encontrado" });
    }
    res.json(data);
  },

  async updateProveedor(req, res) {
    const { id } = req.params;
    const { nombre, email, telefono, direccion } = req.body;
    if (!nombre || !email) {
      return res.status(400).json({ error: "Nombre y email son obligatorios" });
    }
    const { data: proveedorExistente } = await ProveedorModel.getById(id);
    if (!proveedorExistente) {
      return res.status(404).json({ error: "Proveedor no encontrado" });
    }
    const { data, error } = await ProveedorModel.update(id, { nombre, email, telefono, direccion });
    if (error) {
      if (error.code === "23505") {
        return res.status(409).json({ error: "El email ya está registrado" });
      }
      return res.status(500).json({ error: error.message });
    }
    res.json(data);
  },

  async deleteProveedor(req, res) {
    const { id } = req.params;
    const { data: proveedorExistente } = await ProveedorModel.getById(id);
    if (!proveedorExistente) {
      return res.status(404).json({ error: "Proveedor no encontrado" });
    }
    const { error } = await ProveedorModel.delete(id);
    if (error) return res.status(500).json({ error: error.message });
    res.json({ message: "Proveedor eliminado correctamente" });
  }
};

module.exports = ProveedorController;