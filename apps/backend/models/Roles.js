const Roles = (sequelize, DataTypes) => {
    const Role = sequelize.define('roles', {
        id_role: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        }
    },
    {
    timestamps: false,
    }
);

    return Role;
};

module.exports = Roles;