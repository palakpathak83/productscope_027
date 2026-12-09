import "dotenv/config";
import app from "./app.js";

const port = Number(process.env.PORT) || 5000;
if (process.env.MONGODB_URI) {
  const mongoose = await import("mongoose");
  try {
    await mongoose.default.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected.");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  }
}

app.listen(port, () => console.log(`ProductScope API running on http://localhost:${port}`));
