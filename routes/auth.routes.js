const router = require("express").Router();
const authController = require("../controller/auth.controller");
const validate = require("../middleware/validation.middleware");
const {
    registerValidation,
    loginValidation
} = require("../validator/auth.validation");

router.post("/register", registerValidation, validate, authController.register);;
router.post("/login", loginValidation, validate, authController.login);

module.exports = router;