module.exports = (req, res, next) => {
    const userIdFromToken = req.user.id; // Récupère l'ID de l'utilisateur à partir du token JWT
    const userIdFromParams = req.params.id; // Récupère l'ID dans l'URL de la requête

    if (userIdFromToken !== parseInt(userIdFromParams)) {
        return res.status(403).json({
            success: false,
            message: req.t("middlewares.check_user_ownership.errors.ownership_error")
        });
    }

    next();
};
