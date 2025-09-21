const express = require("express");
const ProveedorController = require("../controllers/proveedorController");

const router = express.Router();

router.get('/', ProveedorController.getProveedores);
router.get('/:id',ProveedorController.getProveedorById);
router.post('/',ProveedorController.createProveedor);
router.put('/:id',ProveedorController.updateProveedor);
router.delete('/:id',ProveedorController.deleteProveedor);

module.exports = router;
