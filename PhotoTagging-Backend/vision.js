const vision = require('@google-cloud/vision');

// Use the exact filename
const client = new vision.ImageAnnotatorClient({
    keyFilename: 'C:\\Users\\ahmed\\OneDrive\\Desktop\\PhotoTagging\\PhotoTagging-Backend\\phototaggingapp-38f54-firebase-adminsdk-fbsvc-2a5ecc56de.json'
});

async function analyzeImage(filePath) {
    try {
        const [result] = await client.labelDetection(filePath);
        const labels = result.labelAnnotations;
        return labels.map(label => label.description);
    } catch (err) {
        console.error("Vision API error:", err);
        return [];
    }
}

module.exports = analyzeImage;
