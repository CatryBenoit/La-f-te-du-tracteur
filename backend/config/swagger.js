const swaggerJsdoc = require('swagger-jsdoc');

const swaggerOptions = {
    definition: {
        info: {
            title: 'API Documentation',
            description: 'Documentation API',
        },
        servers: ['http://localhost:3000'],
    },
    apis: ['./routes/*.js'],
};

const specs = swaggerJsdoc(swaggerOptions);

module.exports = specs;
