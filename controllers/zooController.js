const fs = require('fs');
const Animal = require('../models/animal');
const dataPath = './data/zoo.json'

exports.getAllAnimals = (req, res) => {
    try {
        const zooData = JSON.parse(fs.readFileSync(dataPath));
        res.json(zooData);
    } catch(err){
        console.error(err.stack);
        res.status(500).json({ error: 'No se pudieron obtener los animales.'})
    }
}

exports.getAnimalById = (req, res) => {
    const animalId = parseInt(req.params.id);

    if (isNaN(animalId)){
        return res.status(400).json({ error: 'ID del animal no válido.'})
    }

    try {
        const zooData = JSON.parse(fs.readFileSync(dataPath));
        const animal = zooData.find((a) => a.id === animalId);

        if (!animal){
            return res.status(404).json({ error: 'Animal no encontrado'});
        }

        res.json(animal);
    } catch (err) {
        res.status(500).json({ error: 'No se puedo obtener el animal.'})
    }
}

exports.addAnimal = (req, res) => {
    console.log(req.body);
    try {
        const zooData = JSON.parse(fs.readFileSync(dataPath));
        console.log(zooData);
        const newAnimal = new Animal(Date.now(), req.body.name, req.body.species);

        zooData.push(newAnimal);

        fs.writeFileSync(dataPath, JSON.stringify(zooData, null, 2));

        res.json(newAnimal);

    } catch (err){
        res.status(500).json({ error: 'No se pudo agregar el animal.'})
    }
}

exports.updateAnimal = (req, res) => {
    const animalId = parseInt(req.params.id);

    if (isNaN (animalId)) {
        return res.status(400).json({ error: 'ID del animal no es válido.'})
    }

    try {
        const zooData = JSON.parse(fs.readFileSync(dataPath));
        const index = zooData.findIndex((a) => a.id === animalId);
        
        if (index === -1){
            return res.status(404).json({ error: 'Animal no encontrado.'});
        }

        const updateAnimal = zooData[index];
        if (req.body.name) {
            updateAnimal.name = req.body.name;
        }
        if (req.body.species) {
            updateAnimal.species = req.body.species;
        }

        fs.writeFileSync(dataPath, JSON.stringify(zooData, null, 2));

        res.json(updateAnimal);

    } catch (err) {
        res.status(500).json({ error: 'No se pudo actualizar el animal.'})
    }

}

exports.deleteAnimal = (req, res) => {
    const animalId = parseInt(req.params.id);

    if (isNaN(animalId)) {
        return res.status(400).json({ error: 'ID del animal no válido.'})
    }

    try {
        const zooData = JSON.parse(fs.readFileSync(dataPath));
        const index = zooData.findIndex((a) => a.id === animalId);
        
        if (index === -1){
            return res.status(404).json({ error: 'Animal no encontrado.'});
        }

        zooData.splice(index, 1);
        fs.writeFileSync(dataPath, JSON.stringify(zooData, null, 2));

        res.json({ message: 'Animal eliminado exitosamente.'})
    } catch (err) {
        res.status(500).json({ error: 'No se pudo eliminar el animal.'})
    }
}