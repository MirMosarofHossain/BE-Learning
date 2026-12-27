import express from "express"
import { adminCheck } from "../middleware";

const router = express.Router();

router.get("/", adminCheck, (req,res)=>{
    res.status(200).json({
        msg:"suc",
        data:{
            id: 1
        }
    })
})

export default router;