const swaggerJsdoc = require('swagger-jsdoc');

// Swagger definition
const swaggerDefinition = {
    openapi: '3.0.0',
    info: {
        title: 'User Management API',
        version: '1.0.0',
        description: 'A simple Express API for managing users',
    },
    servers: [
        {
            url: 'http://localhost:3000/api',
        },
    ],
    components: {
        schemas: {
            User: {
                type: 'object',
                required: ['name', 'login', 'password', 'email', 'typeId'],
                properties: {
                    name: {
                        type: 'string',
                        description: 'Full name of the user',
                    },
                    login: {
                        type: 'string',
                        description: 'Unique login identifier',
                    },
                    password: {
                        type: 'string',
                        description: 'User\'s password',
                    },
                    email: {
                        type: 'string',
                        description: 'User\'s email address',
                    },
                    typeId: {
                        type: 'integer',
                        description: 'The type of the user (1: client, 2: provider, 3: admin)',
                    },
                },
            },
        },
    },
};

// Options for swagger-jsdoc
const options = {
    definition: swaggerDefinition,
    apis: ['./routes/*.js'], // Adjust the path according to your routes files
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
