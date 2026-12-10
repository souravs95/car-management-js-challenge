import express from "express";
import { fetchTotalCars  } from "../controller/carController.js";

const router = express.Router();

router.get("/", fetchTotalCars);

export default router;