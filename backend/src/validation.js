const Joi = require("joi");

/**
 * Health Goal Schema
 * Defines the structure and validation rules for health goals
 */
const healthGoalSchema = Joi.object({
  title: Joi.string()
    .min(3)
    .max(100)
    .required()
    .messages({
      "string.base": "Title must be a string",
      "string.min": "Title must be at least 3 characters long",
      "string.max": "Title cannot exceed 100 characters",
      "any.required": "Title is required"
    }),
  description: Joi.string()
    .max(500)
    .optional()
    .messages({
      "string.max": "Description cannot exceed 500 characters"
    }),
  category: Joi.string()
    .valid("fitness", "nutrition", "mental-health", "sleep", "hydration", "other")
    .required()
    .messages({
      "any.only": "Category must be one of: fitness, nutrition, mental-health, sleep, hydration, other",
      "any.required": "Category is required"
    }),
  targetValue: Joi.number()
    .positive()
    .precision(2)
    .optional()
    .messages({
      "number.positive": "Target value must be a positive number"
    }),
  unit: Joi.string()
    .max(20)
    .optional()
    .messages({
      "string.max": "Unit cannot exceed 20 characters"
    }),
  startDate: Joi.date()
    .required()
    .messages({
      "date.base": "Start date must be a valid date",
      "any.required": "Start date is required"
    }),
  endDate: Joi.date()
    .min(Joi.ref("startDate"))
    .optional()
    .messages({
      "date.min": "End date must be after start date"
    }),
  priority: Joi.string()
    .valid("low", "medium", "high")
    .default("medium")
    .messages({
      "any.only": "Priority must be one of: low, medium, high"
    }),
  status: Joi.string()
    .valid("active", "completed", "paused", "cancelled")
    .default("active")
    .messages({
      "any.only": "Status must be one of: active, completed, paused, cancelled"
    })
});

/**
 * Update Schema (optional fields for PATCH requests)
 */
const updateHealthGoalSchema = healthGoalSchema.fork(
  ["title", "category", "startDate"],
  schema => schema.optional()
);

/**
 * Validation function for POST requests
 */
function validateHealthGoal(data) {
  return healthGoalSchema.validate(data, { abortEarly: false });
}

/**
 * Validation function for PUT/PATCH requests
 */
function validateUpdateHealthGoal(data) {
  return updateHealthGoalSchema.validate(data, { abortEarly: false });
}

module.exports = {
  healthGoalSchema,
  updateHealthGoalSchema,
  validateHealthGoal,
  validateUpdateHealthGoal
};
