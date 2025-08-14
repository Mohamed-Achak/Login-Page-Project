import express from "express";
import bodyParser from "body-parser";
import bcrypt from "bcrypt";
import cors from "cors";

const app = express();
app.use(bodyParser.json());
app.use(cors()); // allow frontend requests

let users = []; // temporary storage in memory

// Register route
app.post("/register", async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).send("Please provide email and password.");
    }

    // Check if user already exists
    if (users.find(u => u.email === email)) {
        return res.status(400).send("User already exists.");
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    users.push({ email, password: hashedPassword });

    res.send("User registered successfully!");
});

// Login route
app.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const user = users.find(u => u.email === email);
    if (!user) return res.status(400).send("User not found");

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (isPasswordValid) {
        res.send("Login successful!");
    } else {
        res.status(400).send("Invalid credentials");
    }
});

// Start server
app.listen(3000, () => console.log("Server running on http://localhost:3000"));
