const Employees = (sequelize, DataTypes) => {
    const Employee = sequelize.define('employees', {
        id_employee: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        user_id: {
            type: DataTypes.INTEGER,
        },
        department_id: {
            type: DataTypes.INTEGER,
        },
        role_id: {
            type: DataTypes.INTEGER,
        }
    },
    {
    timestamps: false,
    }
);

    Employee.associate = (models) => {
        Employee.belongsTo(models.users, { foreignKey: 'user_id' });
        Employee.belongsTo(models.departments, { foreignKey: 'department_id' });
        Employee.belongsTo(models.roles, { foreignKey: 'role_id' });
    };

    return Employee;
};

module.exports = Employees;