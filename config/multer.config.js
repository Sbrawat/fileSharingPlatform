const multer = require('multer');
// const firebaseStorge = require('multer-firebase-storage');
// const Firebase = require('firebase-admin');
// const serviceAccount = require('../firebase-credentials');

// const storage = firebaseStorage({
//     credential: Firebase.credential.cert(serviceAccount),
//     bucketName: 'dfasdfs.appspot.com'
// });

const upload = multer({
    storage: 'foo'
})

module.exports = upload;