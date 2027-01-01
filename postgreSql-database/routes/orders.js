import express from "express"
import { createOrderSchema, updateOrderSchema } from "../validation-schema/order.validator.js";
import * as orderController from "../controllers/order.controller.js";
import { validateProductPayload } from "../middleware/productValidatore.js";

const router = express.Router();


router.post(
  "/",
  validateProductPayload(createOrderSchema),
  orderController.createOrder,
);

router.get("/", orderController.getAllOrders);

router.get("/:id", orderController.getOrderById);

router.patch("/:id", validateProductPayload(updateOrderSchema), orderController.updateOrder);

router.delete("/:id", orderController.deleteOrder);

export default router;