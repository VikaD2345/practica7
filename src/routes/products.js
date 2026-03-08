const express = require('express');
const router = express.Router();
const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
} = require('../controllers/productsController');

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Добавить ноутбук
 *     tags: [Laptops]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, category, description, price]
 *             properties:
 *               title:
 *                 type: string
 *                 example: ASUS VivoBook 15
 *               category:
 *                 type: string
 *                 example: Игровые ноутбуки
 *               description:
 *                 type: string
 *                 example: Ноутбук с процессором Intel i7, 16GB RAM
 *               price:
 *                 type: number
 *                 example: 85000
 *     responses:
 *       201:
 *         description: Ноутбук добавлен
 *   get:
 *     summary: Получить список ноутбуков
 *     tags: [Laptops]
 *     responses:
 *       200:
 *         description: Список ноутбуков
 */
router.post('/', createProduct);
router.get('/', getProducts);

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Получить ноутбук по id
 *     tags: [Laptops]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Ноутбук найден
 *       404:
 *         description: Ноутбук не найден
 *   put:
 *     summary: Обновить ноутбук
 *     tags: [Laptops]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               category:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *     responses:
 *       200:
 *         description: Ноутбук обновлён
 *   delete:
 *     summary: Удалить ноутбук
 *     tags: [Laptops]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Ноутбук удалён
 */
router.get('/:id', getProductById);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

module.exports = router;
