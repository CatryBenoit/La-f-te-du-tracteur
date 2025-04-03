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
db.sequelize.sync({ alter: true }) //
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
app.use(cors({
    origin: 'http://localhost:8080',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Origin', 'Content-Type', 'Accept', 'Authorization'],
}));

// Body parser
app.use(express.json());

// Routes
const mapDataRouter = require("./routes/mapData.route");
const userRouter = require("./routes/user.router");
const eventRouter = require("./routes/eventRouter");
const productRouter = require("./routes/product.router");
const newsletterRouter = require("./routes/newsletter.router");
const authRoutes = require('./routes/auth.router');
const orderRoutes = require('./routes/order.router');
const orderItemRoutes = require('./routes/orderItem.router')

app.use('/auth', authRoutes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));
app.use('/user', userRouter);
app.use('/api/events', eventRouter);

// Routes pour la carte interactive
app.use('/api/map/getdata', mapDataRouter);
app.use('/api/map/getdata/admin', mapDataRouter);
app.use('/api/map/setActivity', mapDataRouter);

// Produits
app.use('/uploads', express.static('uploads'));
app.use('/products', productRouter);
app.use('/products/type', productRouter);

// Newsletter
app.use('/api/newsletter', newsletterRouter);

// Order
app.use('/orders',orderRoutes)
// OrderItem
app.use('/order-items',orderItemRoutes)

// Lancement du serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
