module.exports = (sequelize, DataTypes) => {

    const KycRequest = sequelize.define("KycRequest", {
        userId: DataTypes.INTEGER,
        documentNumber: DataTypes.STRING,
        status: DataTypes.ENUM(
          "PENDING",
          "APPROVED",
          "REJECTED"
        )
    }, {
        tableName: "kyc_requests"
    });

    KycRequest.associate = (models) => {
        KycRequest.belongsTo(models.User, {
            foreignKey: "userId"
        });
        KycRequest.hasMany(models.KycAudit, {
            foreignKey: "kycRequestId"
        });
    };

    return KycRequest;

};