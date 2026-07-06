const { body } = require("express-validator");

exports.creditValidation = [
    body("amount")
        .isFloat({ gt: 0 })
        .withMessage("Amount must be greater than 0"),
    body("description")
        .optional()
        .isString()
];

exports.debitValidation = [
    body("amount")
        .isFloat({ gt: 0 })
        .withMessage("Amount must be greater than 0"),
    body("description")
        .optional()
        .isString()
];