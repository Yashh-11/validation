import express from "express";
import db from "./configs/db.js";
import UserModel from "./model/userModel.js";
import validation from "./middlewares/validation.js";
import { validationResult } from "express-validator";
import bcrypt from "bcrypt";
import uploadImage from "./middlewares/multer.js";
import cors from "cors"


const port = 8888;
const app = express();

app.use(express.urlencoded());
app.use(express.json());
app.use('/uploads', express.static('uploads'));
app.use(cors({
    origin: 'http://127.0.0.1:5500',
    method: ['GET', 'POST', 'DELETE', 'PATCH']
}))
app.post('/create', uploadImage.single('image'), validation, (req, res) => {

    const error = validationResult(req);
    if (error.array().length != 0) {
        return res.json(error.array())
    } else {
        bcrypt.hash(req.body.password, 10)
            .then(async (hashedPassword) => {

                req.body.password = hashedPassword;
                req.body.image = req.file;
                console.log(req.file);

                const users = await UserModel.create(req.body);
                return res.json(users);
            })
            .catch((error) => {
                return res.json({ error: error.message });
            });
    }
})

app.get('/user', async (req, res) => {
    try {
        const search = req.query.search || '';
        const page = req.query.search || 1;
        const limit = req.query.limit || 5;

        const skip = (page - 1) * limit;
        const total = await UserModel.CountDocument;
        const users = await UserModel.find({ name: { $regex: search, $options: 'i' } })
            .sort({ name: 1 })
            .skip(skip).limit(limit);

        return res.json({ data: users, limit, page, total, skip })

    } catch (error) {
        return res.json({ error: error.message })
    }
})

app.delete('delete/:id', async (req, res) => {
    try {
        const user = await UserModel.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.json({ message: "User not found" });
        }

        return res.json({ message: "User deleted successfully", data: user });

    } catch (error) {
        return res.json({ error: error.message });
    }
});

app.patch('/update/:id', async (req, res) => {
    try {
        const updatedUser = await UserModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        return res.json({
            message: "User updated successfully",
            data: updatedUser
        });

    } catch (error) {
        return res.json({ error: error.message });
    }
});


app.listen(port, (error) => {
    if (error) {
        console.log(error.message);
    } else {
        console.log("Server Started");
        console.log("http://localhost:" + port);
    }
})
