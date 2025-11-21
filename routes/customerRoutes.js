const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/customerController');

router.post('/', ctrl.createCustomer);
router.get('/', ctrl.getCustomers);
router.get('/:id', ctrl.getCustomer);
router.put('/:id', ctrl.updateCustomer);
router.delete('/:id', ctrl.deleteCustomer);

module.exports = router;
