const admin = require('firebase-admin');

const serviceAccount = require('./phototaggingapp-38f54-firebase-adminsdk-fbsvc-2a5ecc56de.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

module.exports = { db };
