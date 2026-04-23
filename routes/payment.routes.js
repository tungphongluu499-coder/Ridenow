const express = require("express");
const router = express.Router();
const db = require("../db");

// ===============================
// CREATE PAYMENT
// ===============================
router.post("/create", (req, res) => {
  const { orderID, amount, payMethod } = req.body;

  // 1. CHECK INPUT
  if (!orderID || !amount || !payMethod) {
    return res.status(400).json({
      message: "Thiếu thông tin thanh toán",
    });
  }

  // Validate payMethod
  const validMethods = ['momo', 'vnpay', 'cash'];
  if (!validMethods.includes(payMethod)) {
    return res.status(400).json({
      message: "Phương thức thanh toán không hợp lệ",
    });
  }

  // 2. CHECK ORDER EXIST
  const checkOrder = `
        SELECT * FROM Orders WHERE orderID = ?
    `;

  db.query(checkOrder, [orderID], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(404).json({
        message: "Không tìm thấy đơn hàng",
      });
    }

    const order = result[0];

    // 3. CHECK ORDER STATUS
    if (order.ordStatus === 'paid') {
      return res.status(400).json({
        message: "Đơn hàng đã được thanh toán trước đó",
      });
    }

    if (order.ordStatus === 'cancelled') {
      return res.status(400).json({
        message: "Không thể thanh toán đơn hàng đã hủy",
      });
    }

    // 4. INSERT PAYMENT
    const insertPay = `
            INSERT INTO Payment (orderID, amount, payMethod, payStatus)
            VALUES (?, ?, ?, 'success')
        `;

    db.query(insertPay, [orderID, amount, payMethod], (err2) => {
      if (err2) return res.status(500).json(err2);

      // 5. UPDATE ORDER STATUS
      const updateOrder = `
                UPDATE Orders
                SET ordStatus = 'paid'
                WHERE orderID = ?
            `;

      db.query(updateOrder, [orderID], (err3) => {
        if (err3) return res.status(500).json(err3);

        res.json({
          message: "Thanh toán thành công",
        });
      });
    });
  });
});

module.exports = router;
