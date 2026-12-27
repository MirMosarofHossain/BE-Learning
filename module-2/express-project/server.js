import express from "express"
import orderRoute from "../express-project/routes/orders.js"
import adminRoute from "../express-project/routes/admin.js";
import { AppError } from "./error.js";

const PROTECTED_ROUTES = [
    "/api/orders",
    "/api/profile",
    "/api/admin"
]

const app = express();
app.use(express.json());
app.use((req, res, next )=>{
    const isLogin = false;
    const currentPath = req.path;
    const isProtectedRoute = PROTECTED_ROUTES.some((path) =>
      currentPath.startsWith(path),
    );
    if(isProtectedRoute && !isLogin){
        const error = new AppError({
            msg: "unathorised",
            status: 401
        })
      return next(error);
    }

    next();
})

app.use("/api/orders", orderRoute);

app.use("/api/admin", adminRoute);

app.use((err, req, res, next)=>{
    res.status(err.status || 500).json({
        msg: err.message || "somethign went wrog"
    })
})

app.listen(8000,()=>{
    console.log("running in 8000");
})