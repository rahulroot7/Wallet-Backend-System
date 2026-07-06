const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");
const validate = require("../middleware/validation.middleware");
const adminController = require("../controller/admin.controller");
const { updateKycValidation } = require("../validator/admin.validation");
const { ROLE } = require("../utils/constants");

router.get(
    "/kyc/pending",
    auth,
    role(ROLE.ADMIN),
    adminController.pendingKyc
);

router.patch(
    "/kyc/:id",
    auth,
    role(ROLE.ADMIN),
    validate,
    updateKycValidation,
    adminController.updateKyc
);

module.exports = router;