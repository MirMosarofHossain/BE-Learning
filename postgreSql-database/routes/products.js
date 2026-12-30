import express from "express"
import { deleteProductByIdController, getAllProductsController, getProductByIdController, postProductController, updateProductByIdController } from "../controllers/product.controllers.js";
import { validateProductPayload } from "../middleware/productValidatore.js";
import { createProductSchema } from "../validation-schema/product.validation.js";

const router = express.Router();

router.post(
  "/",
  validateProductPayload(createProductSchema),
  postProductController,
);

router.get("/", getAllProductsController);
router.get("/:id", getProductByIdController);
router.put(
  "/:id",
  validateProductPayload(createProductSchema),
  updateProductByIdController,
);

router.delete("/:id", deleteProductByIdController);

export default router;