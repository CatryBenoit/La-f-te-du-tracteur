require('dotenv').config();
const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerSpecs = require("./config/swagger.js");
const cors = require('cors');

const mapDataRouter = require("./routes/mapData.route")
const userRouter = require("./routes/userRouter");
const eventRouter = require("./routes/eventRouter");
const productRouter=require("./routes/productRouter")

const logMiddleware = require("./middlewares/logMiddleware");
const app = express();
const PORT = process.env.PORT || 3000;




// Middlewares
app.use(express.json());
//app.use(logMiddleware);
app.use(cors({
    origin: 'http://localhost:8080',  // Permet les requêtes uniquement depuis ce domaine
    methods: ['GET', 'POST', 'PUT', 'DELETE'],  // Méthodes autorisées
    allowedHeaders: ['Content-Type', 'Authorization'],  // En-têtes autorisés
}));

// Routes
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));
app.use('/api/users', userRouter);
app.use('/api/events', eventRouter);

//route pour map
app.use('/api/map/getdata',mapDataRouter);
app.use('/api/map/getdata/admin', mapDataRouter);
app.use('/api/map/setActivity', mapDataRouter);

//route pour les produits
app.use('/uploads', express.static('uploads'));
app.use('/api/products', productRouter);
app.use('/api/products/type', productRouter);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

