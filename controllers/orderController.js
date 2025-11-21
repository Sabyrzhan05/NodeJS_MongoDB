const Order = require('../models/Order');
const Product = require('../models/Product');

exports.createOrder = async (req, res) => {
  try {
    const { customer, items } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Order must have items' });
    }

    let total = 0;
    const builtItems = [];

    for (const it of items) {
      const prod = await Product.findById(it.product);
      if (!prod) return res.status(400).json({ error: `Product ${it.product} not found` });

      if (prod.stock < it.quantity) {
        return res.status(400).json({ error: `Not enough stock for ${prod.name}` });
      }

      
      prod.stock -= it.quantity;
      await prod.save();

      const priceAtOrder = prod.price;
      const sub = priceAtOrder * it.quantity;
      total += sub;

      builtItems.push({
        product: prod._id,
        quantity: it.quantity,
        priceAtOrder
      });
    }

    const order = new Order({ customer, items: builtItems, total });
    await order.save();

    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getOrders = async (req, res) => {
  const orders = await Order.find().populate('customer').populate('items.product');
  res.json(orders);
};

exports.getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('customer').populate('items.product');
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteOrder = async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: 'Order deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
