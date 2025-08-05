module.exports = (sequelize, DataTypes) => {
  const Zone = sequelize.define('Zone', {
    zone_name: DataTypes.STRING,
    nitrogen: DataTypes.FLOAT,
    phosphorus: DataTypes.FLOAT,
    potassium: DataTypes.FLOAT,
  },{
    timestamps: false // 🔥 disables createdAt and updatedAt 
  });
  return Zone;
};
