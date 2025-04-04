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
db.sequelize.sync({ alter: true  })
    .then(() => {
        console.log("Database synchronized.");
    })
    .catch((err) => {
        console.log("Database sync error:", err);
    });

// Middleware de log
const logMiddleware = require("./middlewares/log.middleware");
app.use(logMiddleware);

// CORS - autoriser l'accès depuis le front en localhost:8080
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

// Body parser
app.use(express.json());

// Routes
const userRouter = require("./routes/user.router");
const eventRouter = require("./routes/eventRouter");
app.use('/events', eventRouter);
const newsletterRouter = require("./routes/newsletter.router");
const authRoutes = require('./routes/auth.router');
const faqRoutes = require('./routes/faq.routes');
const productRouter = require('./routes/product.router')
const orderRouter = require('./routes/order.router')
const orderItemRouter = require('./routes/orderItem.router')
const inscriptionDefilerRouter = require("./routes/inscriptionDefiler.router");

app.use('/auth', authRoutes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));
app.use('/user', userRouter);
app.use('/api/events', eventRouter);

// Routes pour la carte interactive
const mapDataRouter = require('./routes/mapData.route');
app.use('/map', mapDataRouter)

// Produits
app.use('/uploads', express.static('uploads'));
app.use('/products', productRouter);
app.use('/products/type', productRouter);

// order
app.use('/orders',orderRouter)
app.use('/order-items',orderItemRouter)

// Newsletter
app.use('/api/newsletter', newsletterRouter);

//tet trad
//const productRoutes = require('../routes/product.router');
//app.use('/api', productRoutes);


// defiler
app.use('/api/defileurs', inscriptionDefilerRouter);

// Lancement du serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

// Intégration des routes FAQ
app.use('/api', faqRoutes);  // Les routes de FAQ seront accessibles sous "/api/faq"
