var express = require('express');
var router = express.Router();
let userModel = require('../schemas/user.js');

// GET all
router.get('/', async function (req, res, next) {
  try {
    let result = await userModel.find({
      isDeleted: false
    }).populate('role');
    res.send(result);
  } catch (error) {
    res.status(500).send({
      message: error.message
    });
  }
});

// GET by id
router.get('/:id', async function (req, res, next) {
  try {
    let result = await userModel.findOne({
      _id: req.params.id, isDeleted: false
    }).populate('role');
    if (result) {
      res.send(result);
    } else {
      res.status(404).send({
        message: "User NOT FOUND"
      });
    }
  } catch (error) {
    res.status(404).send({
      message: error.message
    });
  }
});

// POST - Create
router.post('/', async function (req, res, next) {
  try {
    let newUser = new userModel({
      username: req.body.username,
      password: req.body.password,
      email: req.body.email,
      fullName: req.body.fullName,
      avatarUrl: req.body.avatarUrl,
      role: req.body.role
    });
    await newUser.save();
    res.status(201).send(newUser);
  } catch (error) {
    res.status(400).send({
      message: error.message
    });
  }
});

// PUT - Update
router.put('/:id', async function (req, res, next) {
  try {
    let updated = await userModel.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { $set: req.body },
      { new: true }
    );
    if (updated) {
      res.send(updated);
    } else {
      res.status(404).send({
        message: "User NOT FOUND"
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
    let updated = await userModel.findByIdAndUpdate(
      req.params.id,
      { isDeleted: true },
      { new: true }
    );
    if (updated) {
      res.send(updated);
    } else {
      res.status(404).send({ message: "User NOT FOUND" });
    }
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// POST /enable
router.post('/enable', async function (req, res, next) {
  try {
    let { email, username } = req.body;
    if (!email || !username) {
      return res.status(400).send({
        message: "email và username là bắt buộc"
      });
    }

    let user = await userModel.findOne({
      email,
      username,
      isDeleted: false
    });
    if (!user) {
      return res.status(404).send({
        message: "Không tìm thấy user với email và username tương ứng"
      });
    }
    user.status = true;
    await user.save();
    res.send(user);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

// POST /disable 
router.post('/disable', async function (req, res, next) {
  try {
    let { email, username } = req.body;
    if (!email || !username) {
      return res.status(400).send({
        message: "email và username là bắt buộc"
      });
    }
    let user = await userModel.findOne({
      email, username, isDeleted: false
    });
    if (!user) {
      return res.status(404).send({
        message: "Không tìm thấy user với email và username tương ứng"
      });
    }
    user.status = false;
    await user.save();
    res.send(user);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

module.exports = router;