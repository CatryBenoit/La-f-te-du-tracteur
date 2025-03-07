require('dotenv').config();
const express = require("express");
const passport = require("passport");
const swaggerUi = require("swagger-ui-express");
const swaggerSpecs = require("./config/swagger.js");
const cors = require('cors');

require('./config/passport')(passport); // Charge la config de Passport

const db = require("./models");
db.sequelize.sync({alter: true})
    .then(() => {
        console.log("Database synchronized.");
    })
    .catch((err) => {
        console.log("Database sync error:", err);
    });

const mapDataRouter = require("./routes/mapData.route")
const userRouter = require("./routes/user.router");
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
app.use(passport.initialize());

// Routes d'authentification
const authRoutes = require('./routes/auth.router');
app.use('/auth', authRoutes);

// Routes
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));
app.use('/api/users', userRouter);
app.use('/api/events', eventRouter);

//route pour map
app.use('/api/map/getdata', mapDataRouter);
app.use('/api/map/getdata/admin', mapDataRouter);
app.use('/api/map/setActivity', mapDataRouter);

//route pour les produits
app.use('/uploads', express.static('uploads'));
app.use('/api/products', productRouter);
app.use('/api/products/type', productRouter);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

