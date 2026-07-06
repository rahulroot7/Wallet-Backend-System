const ApiResponse = require("../utils/ApiResponse");
const { sequelize, KycRequest, KycAudit, User } = require("../models");

exports.pendingKyc = async (req, res) => {
    try {
        const data = await KycRequest.findAll({
            where: {
                status: "PENDING"
            },
            include: [{
                model: User,
                attributes: ["id", "name", "email"]
            }]
        });

        return res.json(
            new ApiResponse(200, "Pending KYC", data)
        );

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

exports.updateKyc = async (req, res) => {
    const transaction = await sequelize.transaction();
    try {
        const { id } = req.params;
        const {
            status,
            remarks
        } = req.body;

        const kyc = await KycRequest.findByPk(id, {
            transaction
        });

        if (!kyc) {
            await transaction.rollback();
            return res.status(404).json({
                message: "KYC Request not found"
            });
        }

        if (kyc.status !== "PENDING") {
            await transaction.rollback();

            return res.status(400).json({
                message: "KYC already processed"
            });
        }

        await kyc.update(
            {
                status
            },
            {
                transaction
            }
        );

        await KycAudit.create(
            {
                kycRequestId: kyc.id,
                action: status,
                performedBy: req.user.id,
                remarks
            },
            {
                transaction
            }
        );

        await transaction.commit();

        return res.json(
            new ApiResponse(
                200,
                `KYC ${status}`,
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