import type { Request, Response } from "express";
import { getProductsSchema } from "./product.validations.js";
import { getProductsService } from "./product.services.js";
import asyncHandler from "../../utils/asynchandler.js";
import ApiResponse from "../../utils/ApiResponse.js";



export const getProductsController = asyncHandler(async (
  req: Request,
  res: Response
) => {
   const query = getProductsSchema.parse(req.query);

    const result = await getProductsService(query);

    return res.status(200).json(
      new ApiResponse(200, result, "products fetched succesfully")
    );
});