const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(bodyParser.json());

// connect to database
const db = mysql.createConnection({
    host: "localhost",
    user: "ingredient_user",
    password: "BROKENglass123",
    database: "ingredientai"
});

db.connect(err => {
    if (err) throw err;
    console.log("Connected to database");
});


app.post("/signup", (req, res) => {
    const { username, password } = req.body;

    console.log("Received:", username, password); // 👈 debug

    const sql = "INSERT INTO users (username, password) VALUES (?, ?)";

    db.query(sql, [username, password], (err, result) => {
        if (err) {
            console.log(err);
            return res.json({ message: "Error saving user" });
        }

        res.json({ message: "User registered successfully!" });
    });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});

app.post("/login", (req, res) => {

    const { username, password } = req.body;

    const sql = "SELECT * FROM users WHERE username = ? AND password = ?";

    db.query(sql, [username, password], (err, result) => {

        if (err) {
            return res.status(500).json({ message: "Server error" });
        }

        if (result.length > 0) {
            res.json({ message: "Login successful!" });
        } else {
            res.json({ message: "Invalid username or password" });
        }

    });
});


const axios = require("axios");

const HF_API_KEY = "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";

async function getAIResponse(userInput) {
    const response = await axios.post(
        "https://router.huggingface.co/hf-inference/models/google/flan-t5-large",
        {
            inputs: `
             You Are A Professional Chef and your apperintance asked you to reccomend 3 meals, please help Generate a detailed cooking recipe using ONLY these ingredient:
             ${userInput} 
             Rules:
                - Do not include ingredients that are not listed, but you are allowed to use eseential seasoning (salt, pepper) and oil/butter 
                - Keep recipe under 300 words.
                - Make instructions clear and beginner-friendly.
            

                Output format:
                ### Recipe Title

                **Description:** one short paragraph0.w

                **Ingredients:**
                - bullet list

                **Instructions:**
                1. numbered steps`
                    
            },
        {
            headers: {
                Authorization: `Bearer ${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}`,
            },
        }
    );

    return response.data;
}
const { InferenceClient } = require("@huggingface/inference");

const client = new InferenceClient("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");

app.post("/ai", async (req, res) => {
    console.log("AI route triggered");

    const { userInput } = req.body;
    console.log("User input:", userInput);

    try {

        console.log("Sending request to HuggingFace...");

        const response = await client.chatCompletion({
            model: "openai/gpt-oss-20b:groq",
            messages: [
                {
                    role: "user",
                    content: `You Are A Professional Chef and your apperintance asked you to reccomend 3 meals, please help Generate a detailed cooking recipe using ONLY these ingredient:
             ${userInput} 
             Rules:
                - Do not include ingredients that are not listed, but you are allowed to use eseential seasoning (salt, pepper) and oil/butter 
                - Keep recipe under 300 words.
                - Make instructions clear and beginner-friendly.
            

                Output format:
                ### Recipe Title

                **Description:** one short paragraph per step, but make it detailed, if not possible you can do up to 3 paragraphs

                **Ingredients:**
                - bullet list at the start

                **Instructions:**
                1. numbered steps`
                }
            ]
        });

        console.log("AI response received");

        res.json({
            reply: response.choices[0].message.content
        });

    } catch (err) {
        console.error("AI ERROR:", err);

        res.status(500).json({
            error: "AI request failed"
        });
    }
});

