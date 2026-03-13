const multer = require("multer");
const upload = multer({ dest: "uploads/" });

const middleware=(req,res,next)=>{
upload.single('picture')(req,res,next);

}
module.exports=middleware;