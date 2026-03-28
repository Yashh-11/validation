import {body} from "express-validator";

const validation = [
    body("name").notEmpty().withMessage("Plzz Fill Name"),
    body("email").notEmpty().withMessage("Plzz Fill email"),
    body("password").notEmpty().withMessage("Plzz Fill password"),
]

export default validation;