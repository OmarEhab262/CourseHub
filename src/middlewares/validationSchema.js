import { body, validationResult } from "express-validator";

export const validateCourse = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .bail()
    .isLength({ min: 2 })
    .withMessage("Title must be at least 2 characters long"),

  body("price")
    .notEmpty()
    .withMessage("Price is required")
    .bail()
    .isFloat({ min: 0 })
    .withMessage("Price must be a non-negative number")
    .toFloat(),
];

export const validateUpdateCourse = [
  body("title")
    .optional()
    .trim()
    .isLength({ min: 2 })
    .withMessage("Title must be at least 2 characters long"),

  body("price")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Price must be a non-negative number")
    .toFloat(),
];

export const handleValidation = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      errors: errors.array(),
    });
  }

  next();
};
