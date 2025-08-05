module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    name: DataTypes.STRING,
    email: DataTypes.STRING,
  },{
    timestamps: true // 🔥 disables createdAt and updatedAt 
  });
  return User;
};
