const db = require("../models");
const FAQ = db.FAQ;
const FaqCategory = db.FaqCategory;

exports.getAllFAQs = async (req, res) => {
    try {
        const faqs = await FAQ.findAll({
            include: [
                {
                    model: FaqCategory,
                    as: "category"
                }
            ]
        });

        res.status(200).json(faqs);
    } catch (error) {
        console.error("Erreur lors de la récupération des FAQs", error);
        res.status(500).json({ message: "Erreur serveur lors de la récupération des FAQs" });
    }
};

exports.getFaqTypes = async (req, res) => {
    try {
        const faqs = await FAQ.findAll({
            include: ['category']
        });

        const typesMap = {};
        faqs.forEach(faq => {
            const catId = faq.category_id;
            if (!typesMap[catId]) {
                typesMap[catId] = {
                    idTypeQuestion: catId,
                    LabelTypeQuestion: `Catégorie ${catId}`
                };
            }
        });

        const types = Object.values(typesMap);
        res.status(200).json(types);
    } catch (error) {
        console.error("Erreur lors de la récupération des types de FAQ", error);
        res.status(500).json({ message: "Erreur serveur lors de la récupération des types de FAQ" });
    }
};

exports.getAllCategories = async (req, res) => {
    try {
        const categories = await db.FaqCategory.findAll();
        res.status(200).json(categories);
    } catch (err) {
        console.error("Erreur getAllCategories", err);
        res.status(500).json({ message: "Erreur serveur" });
    }
};

exports.getFAQById = async (req, res) => {
    try {
        const { id } = req.params;
        const faq = await FAQ.findByPk(id, {
            include: [
                {
                    model: FaqCategory,
                    as: "category"
                }
            ]
        });

        if (!faq) {
            return res.status(404).json({ message: "FAQ introuvable" });
        }

        res.status(200).json(faq);
    } catch (error) {
        console.error("Erreur lors de la récupération de la FAQ", error);
        res.status(500).json({ message: "Erreur serveur lors de la récupération de la FAQ" });
    }
};


exports.createFAQ = async (req, res) => {
    try {
        const { question, answer, category_id } = req.body;

        if (!question || !answer || !category_id) {
            return res.status(400).json({ message: "Les champs question, réponse et catégorie sont requis" });
        }

        const newFAQ = await FAQ.create({
            question,
            answer,
            category_id
        });

        res.status(201).json(newFAQ);
    } catch (error) {
        console.error("Erreur lors de la création de la FAQ", error);
        res.status(500).json({ message: "Erreur serveur lors de la création de la FAQ" });
    }
};

exports.updateFAQ = async (req, res) => {
    try {
        const { id } = req.params;
        const { question, answer, category_id } = req.body;

        if (!question || !answer || !category_id) {
            return res.status(400).json({ message: "Les champs question, réponse et catégorie sont requis" });
        }

        const faq = await FAQ.findByPk(id);

        if (!faq) {
            return res.status(404).json({ message: "FAQ introuvable" });
        }

        faq.question = question;
        faq.answer = answer;
        faq.category_id = category_id;
        await faq.save();

        res.status(200).json(faq);
    } catch (error) {
        console.error("Erreur lors de la mise à jour de la FAQ", error);
        res.status(500).json({ message: "Erreur serveur lors de la mise à jour de la FAQ" });
    }
};

exports.deleteFAQ = async (req, res) => {
    try {
        const { id } = req.params;

        const faq = await FAQ.findByPk(id);

        if (!faq) {
            return res.status(404).json({ message: "FAQ introuvable" });
        }

        await faq.destroy();

        res.status(200).json({ message: "FAQ supprimée avec succès" });
    } catch (error) {
        console.error("Erreur lors de la suppression de la FAQ", error);
        res.status(500).json({ message: "Erreur serveur lors de la suppression de la FAQ" });
    }
};
