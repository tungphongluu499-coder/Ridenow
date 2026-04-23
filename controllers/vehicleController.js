const db = require("../db");

exports.getAllVehicles = async (req, res) => {
  try {
    const [rows] = await db.execute(
      'SELECT * FROM vehicle WHERE veStatus = "available"',
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getVehicleById = async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM vehicle WHERE vehicleID = ?", [
      req.params.id,
    ]);
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
