require('dotenv').config();
const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const swaggerSpecs = require("./config/swagger.js");

const paradeRouter = require('./routes/parade.router');
const userRouter = require("./routes/user.router");
const logMiddleware = require("./middlewares/logMiddleware");
const newsletterRouter = require("./routes/newsletter.router");
const inscriptionDefilerRouter = require('./routes/inscriptionDefiler.router');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(logMiddleware);
app.use(cors());

// Routes
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));
app.use('/api/users', userRouter);
app.use('/api/parade', paradeRouter);
app.use("/api/newsletter", newsletterRouter);
app.use('/api/inscriptionDefiler', inscriptionDefilerRouter);

app.listen (PORT);
