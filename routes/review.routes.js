const express = require("express");
const router = express.Router();
const db = require("../db");

// ===============================
// CREATE REVIEW
// ===============================
router.post("/create", (req, res) => {
  const { userID, vehicleID, rating, comment } = req.body;

  if (!userID || !vehicleID || !rating) {
    return res.status(400).json({
      message: "Thiếu thông tin review",
    });
  }

  // 1. CHECK user đã từng thuê xe chưa
  const checkOrder = `
        SELECT * FROM Orders
        WHERE userID = ?
        AND vehicleID = ?
        AND ordStatus = 'paid'
    `;

  db.query(checkOrder, [userID, vehicleID], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(400).json({
        message: "Bạn chưa thuê xe này nên không thể đánh giá",
      });
    }

    // 2. INSERT REVIEW
    const insertSql = `
            INSERT INTO Reviews (userID, vehicleID, rating, comment)
            VALUES (?, ?, ?, ?)
        `;

    db.query(insertSql, [userID, vehicleID, rating, comment || ''], (err2) => {
      if (err2) return res.status(500).json(err2);

      res.status(201).json({
        message: "Gửi đánh giá thành công",
      });
    });
  });
});

router.get("/vehicle/:vehicleID", (req, res) => {
  const vehicleID = req.params.vehicleID;

  const sql = `
        SELECT 
            r.rating,
            r.comment,
            r.createdAt,
            u.userName
        FROM Reviews r
        JOIN Users u ON r.userID = u.userID
        WHERE r.vehicleID = ?
        ORDER BY r.createdAt DESC
    `;

  db.query(sql, [vehicleID], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({
      message: "Lấy review thành công",
      data: result,
    });
  });
});
