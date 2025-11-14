const express = require("express");
const app = express();
const PORT = 3000;

// Test GET API
app.get("/test", (req, res) => {
  res.json({
    success: true,
    message: "Test API working",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
