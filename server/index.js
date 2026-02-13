import express from "express";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
res.send("VortexZen Backend Live");
});

app.get("/api/health", (req, res) => {
res.json({
ok: true,
service: "VortexZen Backend",
status: "alive"
});
});

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
console.log(`VortexZen backend running on port ${PORT}`);
});
