import express from "express";
import poll from "./config/db.js";
import userRouter from "./routes/users.js"
import productRouter from "./routes/products.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();
app.use(express.json());

// app.get("/db-test", async(req , res)=>{
//     try {
//         const result = await poll.query("SELECT * FROM users");
//         console.log(result);
        
//         res.status(200).json({
//           mas: "connected sucess",
//           data: result.rows,
//         });
//     } catch (error) {
//          res.status(500).json({
//            mas: "connection fail",
//          });
//     }
// })

app.use("/api/users", userRouter);
app.use("/api/products", productRouter);

app.use(errorHandler);

app.listen(8000, ()=>{
    console.log("runing");
    
})