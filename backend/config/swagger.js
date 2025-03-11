const swaggerJsdoc = require('swagger-jsdoc');

const options = {
    encoding: 'utf8',
    failOnErrors: true,
    verbose: true,
    format: 'json',
    swaggerDefinition: null,
    definition: {
        openapi: '3.1.0',
        info: {
            title: 'API documentation',
            version: '1.0.0',
            description: 'Documentation of API',
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Development server',
            },
        ],
        components: {
            securitySchemes: {
                BearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },
        },
        security: [
            {
                BearerAuth: [],
            },
        ],
    },
    apis: ['./routes/*.js', './docs/swaggerSchemas.js'],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
