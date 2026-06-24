import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import productRoutes from "./modules/products/product.routes.js"
import categoryRoutes from "./modules/category/category.routes.js"
import errorMiddleware from "./middlewares/error.middleware.js";


const app = express();

app.use(
  cors({
    origin: "https://code-vector-task-psi.vercel.app/",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

//routes
app.use("/api/v1/products",productRoutes)
app.use("/api/v1/categories",categoryRoutes)




app.use(errorMiddleware);
export default app;