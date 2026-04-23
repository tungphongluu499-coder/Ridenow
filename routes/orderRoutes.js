const express = require("express");
const router = express.Router();
const orderCtrl = require("../controllers/orderController");

// POST: /api/orders - Tạo đơn hàng mới
router.post("/", orderCtrl.createOrder);

// GET: /api/orders/user/:userId - Lấy danh sách đơn hàng của một User
router.get("/user/:userId", orderCtrl.getUserOrders);

module.exports = router;
