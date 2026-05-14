const express = require("express");
const cors = require("cors");

const logger = require("./middleware/logger")

const notificationRoutes = require("./routes/notificationRoutes");
const schedulingRoutes = require("./routes/schedulingRoutes");

const app = express();

app.use(cors());
app.use(express.json());

/*
  MANDATORY LOGGING MIDDLEWARE
*/
app.use(logger);

app.use("/api/notifications", notificationRoutes);
app.use("/api/scheduling", schedulingRoutes);

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});