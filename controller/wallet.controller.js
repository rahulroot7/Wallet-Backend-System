const ApiResponse = require("../utils/ApiResponse");
const { Op, fn, col, literal } = require("sequelize");
const {
    sequelize,
    User,
    KycRequest,
    WalletTransaction
} = require("../models");

exports.credit = async (req, res) => {
    try {
        const {
            amount,
            description
        } = req.body;
        const transaction = await WalletTransaction.create({
            userId: req.user.id,
            type: "CREDIT",
            amount,
            description
        });
        return res.status(201).json(
            new ApiResponse(201, "Amount Credited", transaction)
        );

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

exports.balance = async (req, res) => {
    try {
        const transactions = await WalletTransaction.findAll({
            where: {
                userId: req.user.id
            }
        });
        let balance = 0;
        for (const transaction of transactions) {
            if (transaction.type === "CREDIT") {
                balance += Number(transaction.amount);
            } else {
                balance -= Number(transaction.amount);
            }
        }
        return res.json(
            new ApiResponse(200, "Wallet Balance", {
                balance
            })
        );
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

exports.history = async (req, res) => {
    try {

        const transactions = await WalletTransaction.findAll({
            where: {
                userId: req.user.id
            },
            order: [["createdAt", "DESC"]]
        });

        return res.json(
            new ApiResponse(200, "Wallet History", transactions)
        );

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

exports.debit = async (req, res) => {
    const transaction = await sequelize.transaction();

    try {
        const {
            amount,
            description
        } = req.body;

        await User.findByPk(req.user.id, {
            transaction,
            lock: transaction.LOCK.UPDATE
        });

        // Check KYC
        const kyc = await KycRequest.findOne({
            where: {
                userId: req.user.id,
                status: "APPROVED"
            },
            transaction
        });

        if (!kyc) {
            await transaction.rollback();

            return res.status(400).json({
                message: "KYC not approved"
            });
        }

        // Calculate Wallet Balance
        const balanceResult = await WalletTransaction.findOne({
            attributes: [
                [
                    literal(`
                        COALESCE(
                            SUM(
                                CASE
                                    WHEN type = 'CREDIT' THEN amount
                                    ELSE -amount
                                END
                            ),
                            0
                        )
                    `),
                    "balance"
                ]
            ],
            where: {
                userId: req.user.id
            },
            transaction,
            raw: true
        });

        const balance = Number(balanceResult.balance);
        if (balance < Number(amount)) {
            await transaction.rollback();
            return res.status(400).json({
                message: "Insufficient Balance"
            });
        }

        // Todays Start and End
        const start = new Date();
        start.setHours(0, 0, 0, 0);

        const end = new Date();
        end.setHours(23, 59, 59, 999);
        // Calculate Today Debit
        const todayDebitResult = await WalletTransaction.findOne({
            attributes: [
                [
                    fn("COALESCE",
                        fn("SUM", col("amount")),
                        0
                    ),
                    "todayDebit"
                ]
            ],
            where: {
                userId: req.user.id,
                type: "DEBIT",
                createdAt: {
                    [Op.between]: [start, end]
                }
            },
            transaction,
            raw: true
        });
        const todayDebit = Number(todayDebitResult.todayDebit);
        if ((todayDebit + Number(amount)) > 100000) {
            await transaction.rollback();
            return res.status(400).json({
                message: "Daily Debit Limit Exceeded"
            });
        }

        // Create Debit Entry
        const debit = await WalletTransaction.create({
            userId: req.user.id,
            type: "DEBIT",
            amount,
            description
        }, {
            transaction
        });

        await transaction.commit();
        return res.status(201).json(
            new ApiResponse(
                201,
                "Amount Debited Successfully",
                debit
            )
        );
    } catch (error) {
        await transaction.rollback();
        return res.status(500).json({
            message: error.message
        });
    }
};