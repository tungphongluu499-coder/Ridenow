const db = require("../db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  const { fullname, email, password, phone } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    await db.execute(
      "INSERT INTO users (userName, userEmail, userPassword, userPhoneNumber) VALUES (?, ?, ?, ?)",
      [fullname, email, hashedPassword, phone],
    );
    res.status(201).json({ message: "Đăng ký thành công!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const [rows] = await db.execute("SELECT * FROM users WHERE userEmail = ?", [
      email,
    ]);
    if (rows.length === 0)
      return res.status(404).json({ message: "Email không tồn tại" });

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.userPassword);
    if (!isMatch) return res.status(401).json({ message: "Sai mật khẩu" });

    const token = jwt.sign({ id: user.userID }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    res.json({
      token,
      user: { id: user.userID, fullname: user.userName, email: user.userEmail },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
