module.exports = (allowedRoles) => {
    return (req, res, next) => {
        console.log(req.user.userTypeId, allowedRoles);
        if (!req.user) {
            return res.status(401).json({ message: req.t("middlewares.check_role.errors.authorization_error") });
        }

        if (!allowedRoles.includes(req.user.userTypeId)) {
            return res.status(403).json({ message: req.t("middlewares.check_role.errors.forbidding_error") });
        }

        next();
    };
};
