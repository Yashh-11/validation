import mongoose from "mongoose"

const UserSchema = new mongoose.Schema({
    name : {
        type : String,
    },
    email : {
        type : String,
    },
    password : {
        type : String,
    },
    gender:{
        type : String,
    },
    hobby:{
        type : Array,
    },
    image:{
        type : String,
    }
})

const UserModel = mongoose.model('usertb',UserSchema);
export default UserModel;