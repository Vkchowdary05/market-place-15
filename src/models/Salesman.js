module.exports = (sequelize, DataTypes) => {
  const Salesman = sequelize.define('Salesman', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      unique: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    contactNumber: {
      type: DataTypes.STRING,
      allowNull: false
    },
    employeeCode: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    territory: {
      type: DataTypes.STRING,
      allowNull: true
    }
  }, {
    tableName: 'Salesman',
    freezeTableName: true
  });
  
  return Salesman;
};