module.exports = (sequelize, DataTypes) => {

    const KycAudit = sequelize.define("KycAudit", {
        kycRequestId: DataTypes.INTEGER,
        action: DataTypes.STRING,
        performedBy: DataTypes.INTEGER,
        remarks: DataTypes.TEXT
    }, {
        tableName: "kyc_audits"
    });

    KycAudit.associate = (models) => {
        KycAudit.belongsTo(models.KycRequest, {
            foreignKey: "kycRequestId"
        });
    };

    return KycAudit;

};