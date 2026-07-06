const { body } = require("express-validator");

exports.updateKycValidation = [
    body("status")
        .isIn(["APPROVED", "REJECTED"])
        .withMessage("Status must be APPROVED or REJECTED"),

    body("remarks")
        .optional()
        .isString()
];