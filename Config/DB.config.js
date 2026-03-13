const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/mydatabase_testing')
.then(()=>{
   console.log('database connected');
})


module.exports=mongoose