import * as productService from "../services/products.services.js";

export const addProduct = async (req, res) => {
  try {
    const product = req.body;
    if (!product.name || !product.price) {
      return res
        .status(400)
        .json({ message: "Los campos name y price son requeridos" });
    }
    const newProduct = await productService.addProductService(product);
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: "Error al crear producto" });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const id = req.params.id;
    if (id) {
      await productService.deleteProductService(id);
      res.sendStatus(200);
    } else {
      return res.status(400).json({ message: "ID es requerido" });
    }
  } catch (error) {
    console.error("deleteProduct error:", error);
    res
      .status(500)
      .json({ message: "Error al eliminar producto", error: error.message });
  }
};

export const getAllProducts = async (req, res) => {
  try {
    const products = await productService.getAllProductsService();
    res.status(200).json(products);
  } catch (error) {
    console.error("getAllProducts error:", error);
    res
      .status(500)
      .json({ message: "Error al obtener productos", error: error.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const id = req.params.id;
    if (id) {
      const product = await productService.getProductByIdService(id);
      if (product) {
        res.status(200).json(product);
      } else {
        res.status(404).json({ message: "Producto no encontrado" });
      }
    } else {
      return res.status(400).json({ message: "ID es requerido" });
    }
  } catch (error) {
    console.error("getProductById error:", error);
    res
      .status(500)
      .json({ message: "Error al obtener producto", error: error.message });
  }
};
