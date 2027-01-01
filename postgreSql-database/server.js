import express from "express";
import poll from "./config/db.js";
import userRouter from "./routes/users.js"
import productRouter from "./routes/products.js";
import orderRouter from "./routes/orders.js";
import { errorHandler } from "./middleware/errorHandler.js";
import prisma from "./config/prisma.js";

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

// const testDB = async () => {
//   const products = await prisma.product.findFirst({
//     where: {
//       id: 14,
//     },
//   });
//   console.log(products);
// };

// testDB();
const users = await prisma.user.findMany({
  include: {
    orders: true,
  },
});

console.log(users);


app.use("/api/users", userRouter);
app.use("/api/products", productRouter);
app.use("/api/orders", orderRouter);

app.use(errorHandler);

app.listen(8000, ()=>{
    console.log("runing");
    
})