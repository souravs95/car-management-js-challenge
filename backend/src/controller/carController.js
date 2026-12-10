import * as carService from "../services/carService.js";

export const fetchTotalCars = (req, res, next) => {
  try {
    const cars = carService.getCarDetails();

    res.status(200).json(cars);
  } catch (error) {
    next(error);
  }
};