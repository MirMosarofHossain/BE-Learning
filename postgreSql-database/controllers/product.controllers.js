import {
  deleteProductById,
  getAllProducts,
  getProductById,
  postProduct,
  updateProductById,
} from "../services/productServices.js";

export const postProductController = async (req, res, next) => {
  const body = req.body;
  try {
    const result = await postProduct(body);
    res.status(201).json({
      msg: "product post successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
export const getAllProductsController = async (req, res, next) => {
  try {
    const { limit, page, minPrice, maxPrice, search } = req.query;
    const searchTerm = search?.trim();
    // const page = req.query.page;
    const result = await getAllProducts(
      limit,
      page,
      minPrice,
      maxPrice,
      searchTerm,
    );
    res.status(200).json({
      msg: "product fetched successfully",
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

export const getProductByIdController = async (req, res, next) => {
  try {
    const id = req.params.id;
    const result = await getProductById(id);
    res.status(200).json({
      msg: "product fetched successfully",
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

export const updateProductByIdController = async (req, res, next) => {
  try {
    const id = req.params.id;
    const body = req.body;
    const result = await updateProductById(id, body);
    res.status(200).json({
      msg: "product updated successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteProductByIdController = async (req, res, next) => {
  try {
    const id = req.params.id;
    const result = await deleteProductById(id);
    res.status(204).json({
      msg: "product deleted successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};