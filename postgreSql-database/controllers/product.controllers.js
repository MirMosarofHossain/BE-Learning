import {
  deleteProductById,
  deleteProductByIdUsingPrisma,
  getAllProducts,
  getAllProductsUsingPrisma,
  getProductById,
  getProductByIdUsingPrisma,
  postProduct,
  postProductUsingPrisma,
  updateProductById,
  updateProductByIdUsingPrism,
} from "../services/productServices.js";

export const postProductController = async (req, res, next) => {
  const body = req.body;
  try {
    // using sql 
    // const result = await postProduct(body);

    //using prisma
    const result = await postProductUsingPrisma(body);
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

    //using sql
    // const result = await getAllProducts(
    //   limit,
    //   page,
    //   minPrice,
    //   maxPrice,
    //   searchTerm,
    // );

    //using prisma
    const result = await getAllProductsUsingPrisma(
      Number(limit),
      Number(page),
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
    const id = Number(req.params.id);
    //using sql
    // const result = await getProductById(id);

    //using prisma
    const result = await getProductByIdUsingPrisma(id);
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
    // using sql 
    // const result = await updateProductById(id, body);

    //using prism
    const result = await updateProductByIdUsingPrism(Number(id), body);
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
    const id = Number(req.params.id);

    // using sql
    // const result = await deleteProductById(id);

    //using prisma
    const result = await deleteProductByIdUsingPrisma(id);
    res.status(204).json({
      msg: "product deleted successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};