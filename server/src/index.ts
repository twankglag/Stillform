import "dotenv/config";
import express from "express";

const app = express();

const PORT = Number(process.env.PORT ?? 4000);

app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        service: "miette-api"
    });
});

app.listen(PORT, () => {
    console.log(
        `Miette API running at http://localhost:${PORT}`
    );
});