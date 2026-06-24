
import type { Request, Response } from "express";
import { getCategoriesService } from "./category.services.js";
import asyncHandler from "../../utils/asynchandler.js";
import ApiResponse from "../../utils/ApiResponse.js";

export const getCategoriesController = asyncHandler(async(_req: Request,
  res: Response)=>{
      const categories =
      await getCategoriesService();

    return res.status(200).json(
      new ApiResponse(200, categories, "categories fetched successfully")
    );

  })

