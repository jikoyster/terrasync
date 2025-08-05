const express = require('express');
const router = express.Router();
const { User } = require('../models');

router.get('/', async (req, res) => res.json(await User.findAll()));
router.post('/', async (req, res) => res.json(await User.create(req.body)));
router.put('/:id', async (req, res) => {
  await User.update(req.body, { where: { id: req.params.id } });
  res.sendStatus(200);
});
router.delete('/:id', async (req, res) => {
  await User.destroy({ where: { id: req.params.id } });
  res.sendStatus(204);
});

module.exports = router;
