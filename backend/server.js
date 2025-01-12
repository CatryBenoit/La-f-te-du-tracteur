require('dotenv').config();
const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const swaggerSpecs = require("./config/swagger.js");

const paradeRouter = require('./routes/parade.router');
const userRouter = require("./routes/user.router");
const mapDataRouter = require("./routes/mapData.route")
const logMiddleware = require("./middlewares/logMiddleware");
const app = express();
const PORT = process.env.PORT || 3000;

// middlewares
app.use(express.json());
app.use(logMiddleware);
app.use(cors());

// routes
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));
app.use('/api/users', userRouter);
app.use('/api/parade', paradeRouter);

//route pour map
app.use('/api/map/getdata',mapDataRouter);
app.use('/api/map/getdata/admin', mapDataRouter);
app.use('/api/map/setActivity', mapDataRouter);


app.listen (PORT);
