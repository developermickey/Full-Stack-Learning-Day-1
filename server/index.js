require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const connectDB = require("./config/db");
const userRouter = require("./routes/user.route");

const app = express();
const PORT = process.env.PORT || 8001;

// ✅ 1. Connect MongoDB first
connectDB();

// ✅ 2. Middleware setup
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// ✅ 3. Configure CORS properly
app.use(
  cors({
    origin: "http://localhost:5173", // ❌ remove trailing slash — CORS will fail otherwise
    credentials: true, // ✅ needed for sending cookies/JWT via axios
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

// ✅ 4. Route setup
app.use("/api/user", userRouter);

// ✅ 5. Basic route check
app.get("/", (req, res) => {
  res.send("Hello Server 🌐");
});

// ✅ 6. Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on PORT ${PORT}`);
});
