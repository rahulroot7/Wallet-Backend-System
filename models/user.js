module.exports = (sequelize, DataTypes) => {

    const User = sequelize.define("User", {
        roleId: DataTypes.INTEGER,
        name: DataTypes.STRING,
        email: {
            type: DataTypes.STRING,
            unique: true
        },
        password: DataTypes.STRING
    }, {
        tableName: "users"
    });

    User.associate = (models) => {
        User.belongsTo(models.Role, {
            foreignKey: "roleId"
        });
        User.hasMany(models.WalletTransaction, {
            foreignKey: "userId"
        });
        User.hasOne(models.KycRequest, {
            foreignKey: "userId"
        });
    };

    return User;

};