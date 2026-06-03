module.exports = (sequelize, DataTypes) => {

  const Employee = sequelize.define("Employee", {

    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false
    },

    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },

    department: {
      type: DataTypes.STRING,
      allowNull: false
    },

    role: {
      type: DataTypes.STRING,
      allowNull: false
    }

  }, {

    tableName: "employees",

    timestamps: true,

    paranoid: true,

    indexes: [
      {
        unique: true,
        fields: ["email"]
      },

      {
        fields: ["department"]
      }
    ]

  });





  return Employee;
};