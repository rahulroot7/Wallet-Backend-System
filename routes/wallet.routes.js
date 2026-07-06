const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const validate = require("../middleware/validation.middleware");
const walletController = require("../controller/wallet.controller");
const {
    creditValidation,
    debitValidation
} = require("../validator/wallet.validation");

router.post("/credit", auth, creditValidation, validate, walletController.credit);
router.post("/debit", auth, debitValidation, validate, walletController.debit);
router.get("/balance", auth, walletController.balance);
router.get("/history", auth, walletController.history);

module.exports = router;