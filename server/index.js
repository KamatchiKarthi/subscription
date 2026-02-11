const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const dotenv = require("dotenv");
const { errorHandler } = require("./middleware/errorhandler");
const app = express();
const PORT = 3000;
const UserRouter = require("./Routes/userRoutes");
const SubscriptionRouter = require("./Routes/subscriptionRoutes");
dotenv.config();

app.use(express.json());
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }),
);

console.log( '==>',process.env.CLIENT_URL);

app.use(errorHandler);

//connected DB
connectDB();

app.get("/", (req, res) => {
  res.send("hello world");
});

//routes
app.use("/api/auth", UserRouter);
app.use("/api", SubscriptionRouter);

app.listen(PORT, () => {
  console.log(`server is running on http://localhost:${PORT}`);
});
