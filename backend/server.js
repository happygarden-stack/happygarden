import dns from "node:dns";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import partyRoutes from "./routes/partyRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import popupRoutes from "./routes/popupRoutes.js";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";

// Force IPv4 DNS resolution (fixes Render → Gmail SMTP ENETUNREACH error)
dns.setDefaultResultOrder("ipv4first");

// Temporary DNS test to confirm the fix
dns.lookup("smtp.gmail.com", { all: true }, (err, addresses) => {
  console.log("SMTP DNS:", addresses);
});

dotenv.config();

const app = express();

// Trust the first proxy hop (Render, or any host behind a load balancer) so
// req.ip resolves the real client IP from X-Forwarded-For instead of the
// proxy's own address — needed for the reservation endpoint's per-IP rate
// limiting to actually distinguish between visitors.
app.set("trust proxy", 1);

const PORT = process.env.PORT || 5000;


// ======================
// CORS
// ======================

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
      "https://saunaclubhappygarden.com"
    ],
    credentials: true
  })
);


// ======================
// BODY LIMITS
// ======================

app.use(
  express.json({
    limit: "50mb"
  })
);


app.use(
  express.urlencoded({
    extended: true,
    limit: "50mb"
  })
);
console.log("NODE_OPTIONS:", process.env.NODE_OPTIONS);
console.log("Node version:", process.version);

// ======================
// SWAGGER
// ======================

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);


// ======================
// ROUTES
// ======================
app.use(
  "/uploads",
  express.static("uploads")
);
app.use("/api/auth", authRoutes);

app.use("/api/parties", partyRoutes);

app.use("/api/admin", adminRoutes);

app.use("/api/popups", popupRoutes);



// ======================
// HEALTH CHECK
// ======================

app.get("/health", (req, res) => {

  res.status(200).json({
    status: "ok",
    timestamp: new Date()
  });

});



// ======================
// ERROR HANDLER
// MUST BE LAST
// ======================

app.use((err, req, res, next) => {

  console.error("SERVER ERROR:", err);


  if (err.code === "LIMIT_FILE_SIZE") {

    return res.status(413).json({
      error: "File too large. Maximum size is 50MB."
    });

  }


  res.status(500).json({
    error: err.message || "Internal server error"
  });

});



// ======================
// START SERVER
// ======================

app.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );

});