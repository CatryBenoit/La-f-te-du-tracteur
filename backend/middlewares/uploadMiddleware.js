const multer = require("multer");

const storage = multer.memoryStorage(); // Stocker en mémoire avant l'upload sur Cloudinary
const upload = multer({ storage });

module.exports = upload;
