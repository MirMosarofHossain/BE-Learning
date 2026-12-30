import express from "express"
import { getUserController } from "../controllers/user.controller.js";

const router = express.Router();

router.get("/", getUserController);

export default router;