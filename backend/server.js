require('dotenv').config();
const express = require("express");
const passport = require("passport");
const swaggerUi = require("swagger-ui-express");
const swaggerSpecs = require("./config/swagger.js");
const cors = require('cors');
const cookieParser = require('cookie-parser');
const i18nMiddleware = require('./middlewares/i18n.middleware');
const app = express();
app.use(cookieParser()); // Nécessaire pour lire les cookies
app.use(i18nMiddleware); // Middleware de traduction
require('./config/passport')(passport); // Charge la config de Passport
app.use(passport.initialize());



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
const productRouter = require("./routes/product.router")


const logMiddleware = require("./middlewares/log.middleware");
app.use(logMiddleware);

const PORT = process.env.PORT || 3000;

const corsOptions ={
    origin:['http://localhost:3000', 'http://localhost:8080'],
    credentials:true,            //access-control-allow-credentials:true
    //optionSuccessStatus:200
}
app.use(cors(corsOptions));


// Middlewares
app.use(express.json());
//app.use(logMiddleware);
app.use(cors({
    origin: ['http://localhost:8080', 'http://localhost:3000'], // Autoriser toutes les origines (à adapter en production)
    methods: ['GET', 'POST', 'PUT', 'DELETE'], // Autoriser les méthodes nécessaires
    credentials: true,  // Active l'envoi de cookies
    allowedHeaders: ['Content-Type', 'Authorization'],  // En-têtes autorisés
}));

// Routes d'authentification
const authRoutes = require('./routes/auth.router');
app.use('/auth', authRoutes);

// Routes
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));
app.use('/user', userRouter);
app.use('/api/events', eventRouter);

// Routes pour la carte interactive
app.use('/map', mapDataRouter)

// Produits
//app.use('/uploads', express.static('uploads'));
//app.use('/products', productRouter);
//app.use('/products/type', productRouter);

// Newsletter
const newsletterRouter = require("./routes/newsletter.router")
app.use('/api/newsletter', newsletterRouter);

app.use('/events', eventRouter);

//tet trad
//const productRoutes = require('../routes/product.router');
//app.use('/api', productRoutes);


// Lancement du serveur
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
