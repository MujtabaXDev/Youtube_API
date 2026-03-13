const express = require('express');
const router =express.Router()
const {SignUp,Login,Subcribing,unsubcribe,Update} = require('../Controllers/User.controller');
const auth=require('../Middleware/auth.middleware')

const middleware = require('../Middleware/multer.middleware');

router.post('/signup',middleware,SignUp);
router.post('/login',Login);
router.post('/update',auth,middleware,Update);
router.post('/subcribe',auth,Subcribing);
router.post('/unsubcribe',auth,unsubcribe);

module.exports=router;