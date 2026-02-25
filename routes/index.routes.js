const express = require("express");
const authMiddleware = require('../middlewares/authe')
const firebase = require('../config/firebase.config')
const router = express.Router();
const upload = require('../config/multer.config');
const fileModel = require('../models/file.model')

router.get('/home', authMiddleware, async (req, res) => {
    
    const userFiles = await fileModel.find({
        user: req.user.userId
    })

    console.log(userFiles);
    
    const fakeFiles = [
        {
            originalname: "f1"
        },
        {
            originalname: "f2"
        },
        {
            originalname: "f3"
        },
        {
            originalname: "f4"
        }
    ];

    res.render('home', {
        files: fakeFiles
    });
});

router.post('/upload-file', authMiddleware, upload.single('file'), async (req, res) => {
    res.send(req.file);


    const newFile = await fileModel.create({
        path: req.file.path,
        originalname: req.file.originalname,
        user: req.user.userId
    })

    res.json(newFile);
})

router.get('/download/:path', authMiddleware, async (req, res) => {
    const loggedInUserId = req.user.userId;
    const path = req.params.path;
    const file = await fileModel.findOne({
        user: loggedInUserId,
        path: path
    })

    if(!file){
        res.status(401).json({
            message: "Unauthorized"
        })
    }

    const signedUrl = await firebase.storage().bucket().file(path).getSignedUrl(
        {
            action: 'read',
            expires: Date.now() + 60 * 1000
        }
    )

    res.redirect(signedUrl[0])

})

module.exports = router;