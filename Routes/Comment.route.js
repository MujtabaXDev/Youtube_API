const express = require('express');
const router =express.Router()
const {upload_comment,delete_comment,update_comment} = require('../Controllers/Comment.controller');
const auth=require('../Middleware/auth.middleware')

const middleware = require('../Middleware/multer.middleware');

router.post('/new',auth,upload_comment);

router.delete('/:id',auth,delete_comment);
router.post('/update/:id',auth,update_comment);
module.exports=router;