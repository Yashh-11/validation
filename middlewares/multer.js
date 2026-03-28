import multer from "multer";

const Storage = multer.diskStorage({
    destination : (req,file,done)=>{
        return done(null,'uploads/')
    },
    filename:(req,file,done)=>{
        return done(null,file.originalname+'-'+Date.now())
    }
})

const uploadImage = multer({storage : Storage})
export default uploadImage