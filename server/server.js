require("dotenv").config();
const app = require("./application");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5001;

(async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
})();
