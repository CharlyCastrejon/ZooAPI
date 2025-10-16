const express = require('express');
const router = express.Router();
const zooController = require('../controllers/zooController');

router.get('/', zooController.getAllAnimals);
router.post('/animal', zooController.addAnimal);
router.get('/animal/:id', zooController.getAnimalById);
router.put('/animal/:id', zooController.updateAnimal);
router.delete('/animal/:id', zooController.deleteAnimal);

module.exports = router;
