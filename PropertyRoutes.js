const express = require('express');
const router = express.Router();
const Property = require('./models/Property');

router.post('/add', async (req, res) => {
  try {
    const property = new Property(req.body);
    await property.save();
    res.status(201).json(property);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const properties = await Property.find().populate('owner');
    res.status(200).json(properties);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
