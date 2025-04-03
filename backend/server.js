require('dotenv').config();
const express = require("express");
const passport = require("passport");
const swaggerUi = require("swagger-ui-express");
const swaggerSpecs = require("./config/swagger.js");
const cors = require('cors');
const cookieParser = require('cookie-parser');
const i18nMiddleware = require('./middlewares/i18n.middleware');

const app = express();
const db = require("./models");

app.use(cookieParser());
app.use(i18nMiddleware);
require('./config/passport')(passport);
app.use(passport.initialize());

// Connexion à la base de données
db.sequelize.sync({ alter: true})
    .then(() => {
        console.log("Database synchronized.");
    })
    .catch((err) => {
        console.log("Database sync error:", err);
    });

const productRouter = require("./routes/product.router")


const logMiddleware = require("./middlewares/log.middleware");
app.use(logMiddleware);

const corsOptions = {
    origin: ['http://localhost:8080', 'http://localhost:8081'],  // Accepte les 2 frontends
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    optionsSuccessStatus: 200
};

app.use(cors(corsOptions));  // Active CORS avec les options

// Gère les pré-requêtes CORS
app.options('*', cors(corsOptions));

// Middlewares
app.use(express.json());
//app.use(logMiddleware);
app.use(cors({
    origin: ['http://localhost:8080', 'http://localhost:3000'], // Autoriser toutes les origines (à adapter en production)
    methods: ['GET', 'POST', 'PUT', 'DELETE'], // Autoriser les méthodes nécessaires
    credentials: true,  // Active l'envoi de cookies
    allowedHeaders: ['Content-Type', 'Authorization'],  // En-têtes autorisés
}));

// Body parser
app.use(express.json());





// Routes
const userRouter = require("./routes/user.router");
const eventRouter = require("./routes/eventRouter");
const newsletterRouter = require("./routes/newsletter.router");
const authRoutes = require('./routes/auth.router');
const orderRoutes = require('./routes/order.router');
const orderItemRoutes = require('./routes/orderItem.router')
const productRoutes = require('./routes/product.router')

app.use('/auth', authRoutes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));
app.use('/user', userRouter);
app.use('/api/events', eventRouter);

// Routes pour la carte interactive
const mapDataRouter = require('./routes/mapData.route');
app.use('/map', mapDataRouter)

// Produits
app.use('/uploads', express.static('uploads'));
app.use('/products', productRoutes);
app.use('/products/type', productRoutes);

// Newsletter
app.use('/api/newsletter', newsletterRouter);

app.use('/events', eventRouter);

//tet trad
//const productRoutes = require('../routes/product.router');
//app.use('/api', productRoutes);


// Order
app.use('/orders',orderRoutes)
// OrderItem
app.use('/order-items',orderItemRoutes)

// Lancement du serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
