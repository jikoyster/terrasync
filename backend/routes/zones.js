const express = require('express');
const router = express.Router();
const { Zone } = require('../models');

router.get('/', async (req, res) => res.json(await Zone.findAll()));

//router.post('/', async (req, res) => res.json( await Zone.create(req.body)  ));
router.post('/', async (req, res) => {
  try {
    console.log('🧾 req.body:', req.body);  // <== Log this
    const newZone = await Zone.create(req.body);
    res.status(201).json(newZone);
  } catch (error) {
    console.error('Error creating zone:', error);
    res.status(500).json({ error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  await Zone.update(req.body, { where: { id: req.params.id } });
  res.sendStatus(200);
});
router.delete('/:id', async (req, res) => {
  await Zone.destroy({ where: { id: req.params.id } });
  res.sendStatus(204);
});

module.exports = router;
