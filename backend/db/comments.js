const mongoose=require('mongoose')

commentSchema=new mongoose.Schema({

    name:{
        type:String,
        required:true
    },
    userId:String,
    comment:{
        type:String,
        required:true
    }

})

module.exports=mongoose.model("comments",commentSchema)