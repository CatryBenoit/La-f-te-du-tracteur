require('dotenv').config();
const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerSpecs = require("./config/swagger.js");

const mapDataRouter = require("./routes/mapData.route")
const userRouter = require("./routes/userRouter");
const eventRouter = require("./routes/eventRouter");

const logMiddleware = require("./middlewares/logMiddleware");
const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(logMiddleware);

// Routes
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));
app.use('/api/users', userRouter);
app.use('/api/events', eventRouter);

//route pour map
app.use('/api/map/getdata',mapDataRouter);
app.use('/api/map/getdata/admin', mapDataRouter);
app.use('/api/map/setActivity', mapDataRouter);


app.listen (PORT);
