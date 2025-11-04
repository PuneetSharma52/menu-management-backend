import { body } from "express-validator";

/**
 * Category validation rules
 */
export const categoryValidationRules = [
  body("name")
    .trim()
    .notEmpty()
    .optional()
    .withMessage("Name is required")
    .isLength({ min: 2, max: 100 })
    .withMessage("Name must be between 2 and 100 characters"),

  body("image")
    .trim()
    .notEmpty()
    .optional()
    .withMessage("Image URL is required")
    .isURL()
    .withMessage("Image must be a valid URL"),

  body("description")
    .trim()
    .notEmpty()
    .optional()
    .withMessage("Description is required")
    .isLength({ min: 10, max: 500 })
    .withMessage("Description must be between 10 and 500 characters"),

  body("taxApplicability")
    .isBoolean()
    .optional()
    .withMessage("Tax applicability must be a boolean"),

  body("tax")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Tax must be a positive number"),

  body("taxType")
    .optional()
    .isIn(["percentage", "fixed"])
    .withMessage('Tax type must be either "percentage" or "fixed"'),
];

/**
 * Sub Category validation rules
 */
export const subCategoryValidationRules = [
  body("name")
    .trim()
    .notEmpty()
    .optional()
    .withMessage("Name is required")
    .isLength({ min: 2, max: 100 })
    .withMessage("Name must be between 2 and 100 characters"),

  body("image")
    .trim()
    .notEmpty()
    .optional()
    .withMessage("Image URL is required")
    .isURL()
    .withMessage("Image must be a valid URL"),

  body("description")
    .trim()
    .notEmpty()
    .optional()
    .withMessage("Description is required")
    .isLength({ min: 10, max: 500 })
    .withMessage("Description must be between 10 and 500 characters"),

  body("taxApplicability")
    .optional()
    .isBoolean()
    .withMessage("Tax applicability must be a boolean"),

  body("tax")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Tax must be a positive number"),

  body("categoryId")
    .trim()
    .notEmpty()
    .optional()
    .withMessage("Category ID is required")
    .isMongoId()
    .withMessage("Invalid category ID"),
];

/**
 * Item validation rules
 */
export const itemValidationRules = [
  body("name")
    .trim()
    .notEmpty()
    .optional()

    .withMessage("Name is required")
    .isLength({ min: 2, max: 100 })
    .withMessage("Name must be between 2 and 100 characters"),

  body("image")
    .trim()
    .notEmpty()
    .optional()

    .withMessage("Image URL is required")
    .isURL()
    .withMessage("Image must be a valid URL"),

  body("description")
    .trim()
    .notEmpty()
    .optional()

    .withMessage("Description is required")
    .isLength({ min: 10, max: 500 })
    .withMessage("Description must be between 10 and 500 characters"),

  body("taxApplicability")
    .isBoolean()
    .optional()
    .withMessage("Tax applicability must be a boolean"),

  body("tax")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Tax must be a positive number"),

  body("baseAmount")
    .isFloat({ min: 0 })
    .withMessage("Base amount must be a positive number"),

  body("discount")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Discount must be a positive number"),

  body("categoryId")
    .trim()
    .notEmpty()
    .optional()

    .withMessage("Category ID is required")
    .isMongoId()
    .withMessage("Invalid category ID"),

  body("subCategoryId")
    .optional()
    .trim()
    .isMongoId()
    .withMessage("Invalid sub-category ID"),
];
