const express=require('express');

require('dotenv').config();
require('./Config/Cloudinary');
const connectDB=require('./Config/DB.config');

const user=require('./Routes/User.route');
const video=require('./Routes/Video.route');
const comment=require('./Routes/Comment.route');
const app=express();
app.use(express.json())
app.use('/api/user',user)
app.use('/api/video',video);
app.use('/api/comment',comment)
app.get('/',(req,res)=>{
    res.send('Hi ...how are u ')
})
app.listen(2000,()=>{
 console.log(`Server is running at http://localhost:${process.env.port}`);
});