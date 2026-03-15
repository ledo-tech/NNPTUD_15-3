var express = require('express');
var router = express.Router();
let roleModel = require('../schemas/role.js');
let userModel = require('../schemas/user.js');
// GET all
router.get('/', async function (req, res, next) {
    try {
        let result = await roleModel.find({
            isDeleted: false
        });
        res.send(result);
    } catch (error) {
        res.status(500).send({
            message: error.message
        });
    }
});

// GET users theo role 
router.get('/:id/users', async function (req, res, next) {
    try {
        let roleId = req.params.id;
        let users = await userModel.find({
            role: roleId, isDeleted: false
        });
        res.send(users);
    } catch (error) {
        res.status(500).send({
            message: error.message
        });
    }
});

// GET by id
router.get('/:id', async function (req, res, next) {
    try {
        let result = await roleModel.findOne({
            _id: req.params.id, isDeleted: false
        });
        if (result) {
            res.send(result);
        } else {
            res.status(404).send({ message: "Role NOT FOUND" });
        }
    } catch (error) {
        res.status(404).send({ message: error.message });
    }
});

// POST - Create
router.post('/', async function (req, res, next) {
    try {
        let newRole = new roleModel({
            name: req.body.name,
            description: req.body.description || ""
        });
        await newRole.save();
        res.status(201).send(newRole);
    } catch (error) {
        res.status(400).send({
            message: error.message
        });
    }
});

// PUT - Update
router.put('/:id', async function (req, res, next) {
    try {
        let updated = await roleModel.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            { $set: req.body },
            { new: true }
        );
        if (updated) {
            res.send(updated);
        } else {
            res.status(404).send({
                message: "Role NOT FOUND"
            });
        }
    } catch (error) {
        res.status(400).send({
            message: error.message
        });
    }
});

// DELETE - Xoá mềm
router.delete('/:id', async function (req, res, next) {
    try {
        let updated = await roleModel.findByIdAndUpdate(
            req.params.id,
            { isDeleted: true },
            { new: true }
        );
        if (updated) {
            res.send(updated);
        } else {
            res.status(404).send({
                message: "Role NOT FOUND"
            });
        }
    } catch (error) {
        res.status(400).send({
            message: error.message
        });
    }
});

module.exports = router;