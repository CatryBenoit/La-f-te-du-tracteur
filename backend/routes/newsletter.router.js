const express = require("express");
const { subscribeToNewsletter } = require("../controllers/newsletter.controller");

const router = express.Router();
const { sendCustomNewsletter } = require("../controllers/newsletter.controller");
const { unsubscribeFromNewsletter } = require("../controllers/newsletter.controller");

router.post("/send", sendCustomNewsletter);
router.post("/subscribe", subscribeToNewsletter);
router.get('/unsubscribe', unsubscribeFromNewsletter);

module.exports = router;
