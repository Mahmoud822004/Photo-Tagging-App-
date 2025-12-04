const express = require('express');
const cors = require('cors');
const multer = require('multer');
const fs = require('fs');
const analyzeImage = require('./vision'); // Google Vision function
const { db } = require('./firebase');     // Firestore
const cloudinary = require('./cloudinaryConfig');

const app = express();
app.use(cors());
app.use(express.json());

// Multer for temporary file storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'temp/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});
const upload = multer({ storage });

// Create temp folder if not exists
if (!fs.existsSync('temp')) fs.mkdirSync('temp');

// Upload endpoint
app.post('/upload', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).send('No image uploaded');

        console.log("File path:", req.file.path);

        const result = await cloudinary.uploader.upload(req.file.path);
        const imageUrl = result.secure_url;
        console.log("Cloudinary URL:", imageUrl);

        const tags = await analyzeImage(req.file.path);
        console.log("Tags:", tags);

        const photoRef = db.collection('photos').doc();
        await photoRef.set({
            userId: req.body.userId || 'demoUser',
            imageUrl,
            tags,
            createdAt: new Date().toISOString()
        });

        fs.unlinkSync(req.file.path);

        res.json({ message: 'Success', imageUrl, tags });

    } catch (err) {
        console.error("Error details:", err);
        res.status(500).json({ error: err.message });
    }
});


app.listen(3000, () => console.log('Server running on port 3000'));
