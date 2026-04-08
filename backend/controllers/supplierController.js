const Supplier = require("../models/Supplier");

// Add a new supplier
const createSupplier = async (req, res) => {
  try {
    const { supplierName, companyName, phone, email, address, status, notes } = req.body;

    if (!supplierName || !phone) {
      return res.status(400).json({ message: "Supplier name and phone are required" });
    }

    const supplier = await Supplier.create({
      supplierName,
      companyName,
      phone,
      email,
      address,
      status,
      notes,
      createdBy: req.user._id
    });

    res.status(201).json({
      message: "Supplier created successfully",
      supplier
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all suppliers
const getSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.find().sort({ createdAt: -1 });
    res.status(200).json(suppliers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get one supplier by id
const getSupplierById = async (req, res) => {
  try {
    const supplier = await Supplier.findById(req.params.id);

    if (!supplier) {
      return res.status(404).json({ message: "Supplier not found" });
    }

    res.status(200).json(supplier);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update supplier
const updateSupplier = async (req, res) => {
  try {
    const supplier = await Supplier.findById(req.params.id);

    if (!supplier) {
      return res.status(404).json({ message: "Supplier not found" });
    }

    supplier.supplierName = req.body.supplierName ?? supplier.supplierName;
    supplier.companyName = req.body.companyName ?? supplier.companyName;
    supplier.phone = req.body.phone ?? supplier.phone;
    supplier.email = req.body.email ?? supplier.email;
    supplier.address = req.body.address ?? supplier.address;
    supplier.status = req.body.status ?? supplier.status;
    supplier.notes = req.body.notes ?? supplier.notes;

    const updatedSupplier = await supplier.save();

    res.status(200).json({
      message: "Supplier updated successfully",
      supplier: updatedSupplier
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete supplier
const deleteSupplier = async (req, res) => {
  try {
    const supplier = await Supplier.findById(req.params.id);

    if (!supplier) {
      return res.status(404).json({ message: "Supplier not found" });
    }

    await supplier.deleteOne();

    res.status(200).json({ message: "Supplier deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createSupplier,
  getSuppliers,
  getSupplierById,
  updateSupplier,
  deleteSupplier
};