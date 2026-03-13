const express = require('express');
const router =express.Router()
const {upload_comment,delete_comment} = require('../Controllers/Comment.controller');
const auth=require('../Middleware/auth.middleware')

const middleware = require('../Middleware/multer.middleware');

router.post('/new',auth,upload_comment);
router.delete('/:id',auth,delete_comment);

module.exports=router;