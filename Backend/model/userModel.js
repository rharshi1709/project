import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
        match: /^[A-Za-z0-9]{3,}$/,
        unique:true
    },
    password :{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        lowercase:true,
        unique:true
    },
    phone: {
        type: String,
        required: true,
        match: /^[0-9]{10}$/ ,
        unique:true
    }
})

export default mongoose.model('User',userSchema,'users');