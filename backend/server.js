
const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Portfolio Backend is Running!");
});

// Contact form route
app.post("/contact", async (req, res) => {
    try {
        const { name, email, message } = req.body;

        await db.execute(
            "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)",
            [name, email, message]
        );

        console.log("Contact message saved successfully!");

        res.json({
            success: true,
            message: "Your message has been saved successfully!"
        });

    } catch (error) {
        console.error("Database error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to save your message."
        });
    }
});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
