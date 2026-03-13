const express = require('express');
const router =express.Router()
const {upload,update,my_al,al,Like,Dislike,Delete,category,tag,videoById} = require('../Controllers/Video.controller');
const auth=require('../Middleware/auth.middleware');
const vedio_middleware=require('../Middleware/multer_vedio.middleware')



router.post('/upload',auth,vedio_middleware,upload);
router.post('/Like',auth,Like);
router.get('/category/:c',category);
router.get('/tag/:c',tag);
router.get('/videoById/:id',auth,videoById);
router.post('/Dislike',auth,Dislike);
+
router.get('/my_all',auth,my_al);
router.get('/all',al);
router.delete("/:id",auth,Delete);
router.post('/update/:id',auth,vedio_middleware,update,);

module.exports=router