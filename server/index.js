import express from "express";
import pkg from "pg";

const { Pool } = pkg;

// ================================
// Database (Railway Postgres)
// ================================
const pool = new Pool({
connectionString: process.env.DATABASE_URL,
ssl: { rejectUnauthorized: false },
});

// ================================
// App Setup
// ================================
const app = express();
app.use(express.json());

// ================================
// Root Route (shows backend is live)
// ================================
app.get("/", (req, res) => {
res.send(`
<html>
<head>
<title>VortexZen Backend</title>
<style>
body {
background: #0b0f1a;
color: #e5e7eb;
font-family: -apple-system, BlinkMacSystemFont, sans-serif;
display: flex;
align-items: center;
justify-content: center;
height: 100vh;
}
.box {
text-align: center;
}
h1 {
font-size: 2.5rem;
margin-bottom: 0.5rem;
}
p {
opacity: 0.7;
}
</style>
</head>
<body>
<div class="box">
<h1>VortexZen Backend Live</h1>
<p>Infrastructure online</p>
</div>
</body>
</html>
`);
});

// ================================
// Health Check
// ================================
app.get("/api/health", (req, res) => {
res.json({
ok: true,
service: "VortexZen Backend",
status: "alive",
});
});

// ================================
// Database Test Route
// ================================
app.get("/api/db-test", async (req, res) => {
try {
const result = await pool.query("SELECT NOW()");
res.json({
ok: true,
database: "connected",
time: result.rows[0],
});
} catch (err) {
res.status(500).json({
ok: false,
error: err.message,
});
}
});

// ================================
// Server Start
// ================================
const PORT = process.env.PORT || 8787;

app.listen(PORT, () => {
console.log(`🚀 VortexZen backend running on port ${PORT}`);
});
