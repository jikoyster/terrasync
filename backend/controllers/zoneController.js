const { Zone } = require('../models');

exports.getAllZones = async (req, res) => {
  const zones = await Zone.findAll();
  res.json(zones);
};
