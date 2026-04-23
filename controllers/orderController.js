const db = require("../db");

exports.createOrder = async (req, res) => {
  const {
    user_id,
    vehicle_id,
    start_date,
    end_date,
    has_driver,
    delivery_type,
    total_price,
  } = req.body;
  try {
    // 1. Tạo đơn hàng mới trong bảng orders
    const [result] = await db.execute(
      "INSERT INTO orders (user_id, vehicle_id, start_date, end_date, has_driver, delivery_type, total_price) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [
        user_id,
        vehicle_id,
        start_date,
        end_date,
        has_driver,
        delivery_type,
        total_price,
      ],
    );

    // 2. Cập nhật trạng thái xe thành 'busy' để người khác không đặt trùng
    await db.execute('UPDATE vehicles SET status = "busy" WHERE id = ?', [
      vehicle_id,
    ]);

    res.status(201).json({
      success: true,
      message: "Đặt đơn hàng thành công!",
      orderId: result.insertId,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.getUserOrders = async (req, res) => {
  const { userId } = req.params;
  try {
    const [rows] = await db.execute(
      `SELECT o.*, v.name as vehicle_name, v.image_url 
             FROM orders o 
             JOIN vehicles v ON o.vehicle_id = v.id 
             WHERE o.user_id = ?`,
      [userId],
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
