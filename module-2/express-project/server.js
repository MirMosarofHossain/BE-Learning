import express from "express"
import orderRoute from "../express-project/routes/orders.js"
const app = express();
app.use(express.json());

app.use("/api/orders", orderRoute);

app.listen(8000,()=>{
    console.log("running in 8000");
})