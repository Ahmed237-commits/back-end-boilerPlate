const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
  definition: {
    openapi: "3.0.0",

    info: {
      title: "My Next Shop API",
      version: "1.0.0",
      description: "REST API Documentation",
    },
components: {
  securitySchemes: {
    bearerAuth: {
      type: "http",
      scheme: "bearer",
      bearerFormat: "JWT",
    },
  },

  schemas: {
    RegisterRequest: {
      type: "object",
      required: ["name", "email", "password"],
      properties: {
        name: {
          type: "string",
          example: "Ahmed",
        },
        email: {
          type: "string",
          format: "email",
          example: "ahmed@example.com",
        },
        password: {
          type: "string",
          format: "password",
          example: "Password123",
        },
      },
    },

    LoginRequest: {
      type: "object",
      required: ["email", "password"],
      properties: {
        email: {
          type: "string",
          format: "email",
          example: "ahmed@example.com",
        },
        password: {
          type: "string",
          format: "password",
          example: "Password123",
        },
      },
    },

    RefreshTokenRequest: {
      type: "object",
      required: ["refreshToken"],
      properties: {
        refreshToken: {
          type: "string",
        },
      },
    },

    ForgotPasswordRequest: {
      type: "object",
      required: ["email"],
      properties: {
        email: {
          type: "string",
          format: "email",
        },
      },
    },

    ResetPasswordRequest: {
      type: "object",
      required: ["token", "password"],
      properties: {
        token: {
          type: "string",
        },
        password: {
          type: "string",
          format: "password",
        },
      },
    },

    CreateUserRequest: {
      type: "object",
      required: ["name", "email", "password"],
      properties: {
        name: {
          type: "string",
          example: "Ahmed",
        },
        email: {
          type: "string",
          format: "email",
          example: "ahmed@example.com",
        },
        password: {
          type: "string",
          format: "password",
          example: "Password123",
        },
      },
    },

    UpdateUserRequest: {
      type: "object",
      properties: {
        name: {
          type: "string",
        },
        email: {
          type: "string",
          format: "email",
        },
        password: {
          type: "string",
          format: "password",
        },
      },
    },

    User: {
      type: "object",
      properties: {
        id: {
          type: "string",
        },
        name: {
          type: "string",
        },
        email: {
          type: "string",
          format: "email",
        },
        role: {
          type: "string",
          enum: ["user", "admin"],
        },
        isEmailVerified: {
          type: "boolean",
        },
        avatar: {
          type: "string",
        },
      },
    },
  },
},
    servers: [
      {
        url: "http://localhost:8000",
        description: "Development Server",
      },
    ],
  },

  apis: [
  "./modules/**/*.route.js",
  "./modules/**/*.docs.js",
],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = {
  swaggerUi,
  swaggerSpec,
};