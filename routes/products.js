var express = require('express');
var router = express.Router();
let productModel = require('../schemas/products');
const { default: slugify } = require('slugify');

router.get('/', async function (req, res, next) {
  try {
    let result = await productModel.find({ isDeleted: false });
    res.send(result);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

router.get('/:id', async function (req, res, next) {
  try {
    let id = req.params.id;
    let result = await productModel.findOne({
      isDeleted: false,
      _id: id
    });
    if (result) {
      res.send(result);
    } else {
      res.status(404).send({ message: "Product NOT FOUND" });
    }
  } catch (error) {
    res.status(404).send({ message: error.message });
  }
});

router.post('/', async function (req, res, next) {
  try {
    let body = req.body;
    let slug = body.slug;
    if (!slug && body.title) {
      slug = slugify(body.title, {
        replacement: '-',
        lower: true,
        strict: false,
      });
    }

    let newProduct = new productModel({
      title: body.title,
      slug: slug,
      price: body.price,
      description: body.description,
      images: body.images,
      category: body.category
    });
    await newProduct.save();
    res.status(201).send(newProduct);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

router.put('/:id', async function (req, res, next) {
  try {
    let id = req.params.id;
    let body = req.body;

    if (body.title && !body.slug) {
      body.slug = slugify(body.title, {
        replacement: '-',
        lower: true,
        strict: false,
      });
    }

    let updatedItem = await productModel.findByIdAndUpdate(id, body, {
      new: true
    });

    if (updatedItem) {
      res.send(updatedItem);
    } else {
      res.status(404).send({ message: "Product NOT FOUND" });
    }
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

router.delete('/:id', async function (req, res, next) {
  try {
    let id = req.params.id;
    let updatedItem = await productModel.findByIdAndUpdate(id, {
      isDeleted: true
    }, {
      new: true
    });

    if (updatedItem) {
      res.send(updatedItem);
    } else {
      res.status(404).send({ message: "Product NOT FOUND" });
    }
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});


module.exports = router;
