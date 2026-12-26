import express from "express"
import { createOrder, getAllOrders } from "./orderService.js";

const app = express();
const PORT = 8080;

app.use(express.json());

app.get("/",(req,res)=>{
    res.send("welcome to express js");
})

app.get("/api/orders", async(req,res)=>{
    const allOrders = await getAllOrders();
    // res.writeHead(200, {
    //     "content-type": "application/json"
    // })
    res.status(200).json({
        msg: "order fetched successfully",
        data: allOrders
    })
})

app.post("/api/orders", async (req, res)=>{
    try {
          const newOrder = { ...req.body, createdAt: Date.now() };
          const result = await createOrder(newOrder);
          res.status(201).json({
            msg:"created",
            data: result
          })
    } catch (error) {
        res.status(500).json({
            msg: 'something went wrong'
        })
        
    }
});

app.listen(PORT,()=>{
    console.log("8080 running");
    
})