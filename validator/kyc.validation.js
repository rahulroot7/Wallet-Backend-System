const { body } = require("express-validator");

exports.submitKycValidation = [
    body("documentNumber")
        .notEmpty()
        .withMessage("Document Number is required")
];