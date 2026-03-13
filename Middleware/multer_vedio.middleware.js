const multer = require("multer");
const upload = multer({ dest: "uploads/" });

const vedio_middleware=(req,res,next)=>{
upload.fields([
    { name: "thumb", maxCount: 1 },
    { name: "video", maxCount: 1 }
  ])(req,res,next);
};


module.exports=vedio_middleware;