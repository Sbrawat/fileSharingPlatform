const Firebase = require('firebase-admin');
const serviceAccount = require('../firebase-credentials');

const firebase = Firebase.initializeApp({
    credential: firebase.credential.cert(serviceAccount),
    storageBucket: 'dfasdfs.appspot.com'
})

module.exports = Firebase;