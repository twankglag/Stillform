import "dotenv/config";
import express from "express";
import { pool } from "./db.js";

const app = express();

const PORT = Number(process.env.PORT ?? 4000);

app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        service: "miette-api"
    });
});

app.get("/api/db-health", async (_req, res) => {
    try {
        const result = await pool.query(
            "SELECT COUNT(*)::integer AS product_count FROM products"
        );

        res.status(200).json({
            status: "ok",
            database: "connected",
            productCount: result.rows[0].product_count
        });
    } catch (error) {
        console.error("Database error:", error);
        res.status(500).json({
            status: "error",
            database: "unavailable"
        });
    }
});

app.listen(PORT, () => {
    console.log(
        `Miette API running at http://localhost:${PORT}`
    );
});