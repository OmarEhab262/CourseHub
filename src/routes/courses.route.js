import express from "express";

import {
  getAllCourses,
  getSingleCourse,
  postNewCourse,
  updateCourse,
  deleteCourse,
} from "../controllers/courses.controllers.js";
import {
  handleValidation,
  validateCourse,
  validateUpdateCourse,
} from "../middlewares/validationSchema.js";

export const routerCourses = express.Router();

routerCourses.get("/", getAllCourses);

routerCourses.get("/:id", getSingleCourse);

routerCourses.post("/", validateCourse, handleValidation, postNewCourse);

routerCourses.patch(
  "/:id",
  validateUpdateCourse,
  handleValidation,
  updateCourse,
);

routerCourses.delete("/:id", deleteCourse);
