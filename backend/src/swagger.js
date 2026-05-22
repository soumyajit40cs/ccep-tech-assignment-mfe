
const swaggerJSDoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Health Goals Microservice API",
      version: "1.0.0",
      description: "RESTful API for managing health goals in a MACH architecture",
      contact: {
        name: "Health Platform Team"
      }
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Development server"
      }
    ],
    components: {
      schemas: {
        HealthGoal: {
          type: "object",
          required: ["title", "category", "startDate"],
          properties: {
            id: {
              type: "string",
              format: "uuid",
              description: "Unique identifier (auto-generated)"
            },
            title: {
              type: "string",
              minLength: 3,
              maxLength: 100,
              description: "Goal title"
            },
            description: {
              type: "string",
              maxLength: 500,
              description: "Detailed description of the goal"
            },
            category: {
              type: "string",
              enum: ["fitness", "nutrition", "mental-health", "sleep", "hydration", "other"],
              description: "Goal category"
            },
            targetValue: {
              type: "number",
              description: "Target value to achieve",
              example: 10000
            },
            unit: {
              type: "string",
              maxLength: 20,
              description: "Unit of measurement",
              example: "steps"
            },
            startDate: {
              type: "string",
              format: "date-time",
              description: "Goal start date"
            },
            endDate: {
              type: "string",
              format: "date-time",
              description: "Goal end date (optional)"
            },
            priority: {
              type: "string",
              enum: ["low", "medium", "high"],
              default: "medium",
              description: "Goal priority level"
            },
            status: {
              type: "string",
              enum: ["active", "completed", "paused", "cancelled"],
              default: "active",
              description: "Current status of the goal"
            },
            createdAt: {
              type: "string",
              format: "date-time",
              description: "Creation timestamp (auto-generated)"
            },
            updatedAt: {
              type: "string",
              format: "date-time",
              description: "Last update timestamp (auto-generated)"
            }
          }
        },
        Error: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: false
            },
            error: {
              type: "string"
            }
          }
        },
        ValidationError: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: false
            },
            errors: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  field: {
                    type: "string"
                  },
                  message: {
                    type: "string"
                  }
                }
              }
            }
          }
        }
      }
    }
  },
  apis: ["./src/swagger/*.js"]
};

module.exports = swaggerJSDoc(options);
