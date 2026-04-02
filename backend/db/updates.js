const mongoose=require('mongoose')

updateSchema=new mongoose.Schema({

    email:{
        type:String,
        required:true
    },
})

module.exports=mongoose.model("updates",updateSchema)