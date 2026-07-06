const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const authRoutes = require("./routes/auth.routes");
const kycRoutes = require("./routes/kyc.routes");
const adminRoutes = require("./routes/admin.routes");
const walletRoutes = require("./routes/wallet.routes");

const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/admin", adminRoutes);
app.use("/api", authRoutes);
app.use("/api", kycRoutes);
app.use("/api/wallet", walletRoutes);

module.exports = app;