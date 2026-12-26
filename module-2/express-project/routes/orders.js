import express from "express";
import {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrderStatusById,
} from "../services/orderServies.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const allOrders = await getAllOrders();
  res.status(200).json({
    msg: "fetched",
    data: allOrders,
  });
});

router.post("/", async (req, res) => {
  const body = req.body;
  const data = await createOrder(body);
  res.status(201).json({
    msg: "created",
    data: data,
  });
});

router.get("/:id", async (req, res) => {
  const result = await getOrderById(Number(req.params.id));
  if (result) {
    res.status(200).json({
      msg: "fetched",
      data: result,
    });
  } else {
    res.status(404).json({
      msg: "not found",
    });
  }
});

router.patch("/:id", async (req, res) => {
    try {
        const status = req.body.status;
         const result = await updateOrderStatusById(Number(req.params.id), status);
         res.status(200).json({
           msg: "fetched",
           data: result,
         });
    } catch (error) {
            res.status(error?.status ?? 500).json({
              msg: error?.message ?? "something went wrong",
            });
    }

});

export default router;
