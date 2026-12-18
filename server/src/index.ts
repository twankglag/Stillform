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

app.get("/api/products", async (_req, res) => {
    try {
        const result = await pool.query(
            `SELECT *
             FROM products
             WHERE is_active = TRUE
             ORDER BY id ASC`
        );

        res.status(200).json(result.rows);

    } catch (error) {
        console.error("Failed to fetch products:", error);

        res.status(500).json({
            message: "Failed to fetch products"
        });
    }
});

app.get("/api/products/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isSafeInteger(id) || id <= 0) {
            res.status(400).json({
                message: "Invalid product ID"
            });
            return;
        }

        const result = await pool.query(
            `SELECT *
             FROM products
             WHERE id = $1 AND is_active = TRUE`,
            [id]
        );

        if (result.rows.length === 0) {
            res.status(404).json({
                message: "Product not found"
            });
            return;
        }

        res.status(200).json(result.rows[0]);

    } catch (error) {
        console.error("Failed to fetch product:", error);

        res.status(500).json({
            message: "Failed to fetch product"
        });
    }
});

app.listen(PORT, () => {
    console.log(
        `Miette API running at http://localhost:${PORT}`
    );
});