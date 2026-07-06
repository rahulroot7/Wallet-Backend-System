const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const validate = require("../middleware/validation.middleware");
const { submitKycValidation } = require("../validator/kyc.validation");
const kycController = require("../controller/kyc.controller")

router.post(
    "/kyc/submit",
    auth,
    submitKycValidation,
    validate,
    kycController.submit
);

module.exports = router;