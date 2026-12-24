require("dotenv").config();

const app = require("./src/app");
const PORT = process.env.PORT || 3000;
const connectWithDB = require("./src/config/db");
const invokeGeminiAI = require("./src/services/ai.service");
connectWithDB();
invokeGeminiAI();
app.listen(PORT, () => {
  console.log(`Server Started: http://localhost:${PORT}`);
});
