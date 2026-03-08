const { nanoid } = require('nanoid');
const { products } = require('../data/store');

function createProduct(req, res) {
  const { title, category, description, price } = req.body;
  if (!title || !category || !description || price === undefined)
    return res.status(400).json({ error: 'Все поля обязательны' });

  const product = {
    id: nanoid(),
    title,
    category,
    description,
    price: Number(price)
  };
  products.push(product);
  res.status(201).json(product);
}

function getProducts(req, res) {
  res.json(products);
}

function getProductById(req, res) {
  const product = products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: 'Ноутбук не найден' });
  res.json(product);
}

function updateProduct(req, res) {
  const idx = products.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Ноутбук не найден' });

  products[idx] = { ...products[idx], ...req.body };
  res.json(products[idx]);
}

function deleteProduct(req, res) {
  const idx = products.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Ноутбук не найден' });

  products.splice(idx, 1);
  res.json({ message: 'Ноутбук удалён' });
}

module.exports = { createProduct, getProducts, getProductById, updateProduct, deleteProduct };
