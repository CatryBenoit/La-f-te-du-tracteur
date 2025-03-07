const passport = require('passport');

const jwtAuthMiddleware = passport.authenticate('jwt', { session: false });

app.get('/api/protected', jwtAuthMiddleware, (req, res) => {
    res.status(200).json({ message: 'Accès autorisé', user: req.user });
});
