const { sequelize, KycRequest, KycAudit } = require("../models");
const ApiResponse = require("../utils/ApiResponse");

exports.submit = async (req, res) => {
    const transaction = await sequelize.transaction();

    try {
        const { documentNumber } = req.body;

        const exists = await KycRequest.findOne({
            where: {
                userId: req.user.id
            },
            transaction
        });

        if (exists) {
            await transaction.rollback();

            return res.status(400).json({
                message: "KYC already submitted"
            });
        }

        const kyc = await KycRequest.create({
            userId: req.user.id,
            documentNumber,
            status: "PENDING"
        }, {
            transaction
        });

        await KycAudit.create({
            kycRequestId: kyc.id,
            action: "SUBMITTED",
            performedBy: req.user.id,
            remarks: "KYC Submitted"
        }, {
            transaction
        });

        await transaction.commit();

        return res.status(201).json(
            new ApiResponse(
                201,
                "KYC Submitted Successfully",
                kyc
            )
        );

    } catch (error) {

        await transaction.rollback();

        return res.status(500).json({
            message: error.message
        });

    }
};