const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

// ✅ Allow requests from React (localhost:3000)
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/issues", require("./routes/issueRoutes"));

const PORT = process.env.PORT || 5001;
const fs = require("fs");
if (!fs.existsSync("uploads")) fs.mkdirSync("uploads");

app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
