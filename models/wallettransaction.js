module.exports = (sequelize, DataTypes) => {

    const WalletTransaction = sequelize.define("WalletTransaction", {
        userId: DataTypes.INTEGER,
        type: DataTypes.ENUM(
            "CREDIT",
            "DEBIT"
        ),
        amount: DataTypes.DECIMAL(15,2),
        description: DataTypes.STRING
    }, {
        tableName: "wallet_transactions"
    });

    WalletTransaction.associate = (models) => {

        WalletTransaction.belongsTo(models.User, {
            foreignKey: "userId"
        });

    };

    return WalletTransaction;

};