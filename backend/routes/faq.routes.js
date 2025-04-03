const express = require('express');
const router = express.Router();
const faqController = require('../controllers/faq.controller');


router.get('/faq/types', faqController.getFaqTypes);
router.get('/faq/categories', faqController.getAllCategories);
router.get('/faq', faqController.getAllFAQs);
router.get('/faq/:id', faqController.getFAQById);

router.post('/faq', faqController.createFAQ);
router.put('/faq/:id', faqController.updateFAQ);
router.delete('/faq/:id', faqController.deleteFAQ);

module.exports = router;
