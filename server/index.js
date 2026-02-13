import express from "express";

const app = express();
app.use(express.json());

// Root route (so Railway + humans see it's live)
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
font-size: 2.2rem;
margin-bottom: 0.5rem;
}
p {
opacity: 0.8;
}
</style>
</head>
<body>
<div class="box">
<h1>VortexZen Backend</h1>
<p>Status: Online • Railway Production</p>
</div>
</body>
</html>
`);
});

// Health check (for frontend + monitoring)
app.get("/api/health", (req, res) => {
res.json({
ok: true,
service: "VortexZen Backend",
status: "alive",
});
});

const PORT = process.env.PORT || 8787;
app.listen(PORT, () => {
console.log(`🚀 VortexZen backend running on port ${PORT}`);
});
