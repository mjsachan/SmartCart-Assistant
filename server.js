require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public")); // frontend support

// ---------------- ROOT FIX ----------------
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

// ---------------- DB CONNECT ----------------
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("DB connected ✅"))
    .catch(err => console.log(err));

// ---------------- MODELS ----------------
const Product = mongoose.model("Product", {
    product_id: Number,
    name: String,
    price: Number,
    keywords: [String]
});

const Chat = mongoose.model("Chat", {
    user: { type: String, default: "guest" },
    message: String,
    response: String,
    createdAt: { type: Date, default: Date.now }
});

// ---------------- KEYWORD ENGINE ----------------
function extractKeywords(text = "") {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9 ]/g, " ")
        .split(" ")
        .filter(Boolean);
}

// ---------------- PRODUCT SEARCH ----------------
async function searchProducts(text) {
    const keywords = extractKeywords(text);

    return await Product.find({
        keywords: {
            $regex: keywords.join("|"),
            $options: "i"
        }
    }).limit(10);
}

// ---------------- GEMINI CALL ----------------
async function callGemini(prompt) {
    try {
        const response = await fetch(
            `${process.env.GEMINI_ENDPONINT}?key=${process.env.GEMINI_KEY}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{ text: prompt }]
                    }]
                })
            }
        );

        const data = await response.json();

        console.log("Gemini response:", JSON.stringify(data, null, 2));

        return data?.candidates?.[0]?.content?.parts?.[0]?.text
            || "Sorry, I couldn't generate a response.";

    } catch (err) {
        console.error("Gemini error:", err);
        return "AI service temporarily unavailable.";
    }
}

// ---------------- CHAT API ----------------
app.post("/api/chat", async (req, res) => {
    try {
        const { text, user = "guest" } = req.body;

        console.log("Incoming:", text);

        // 1. Find products
        const products = await searchProducts(text);
        console.log(products);
        // 2. Build product context
        const productList = products.length
            ? products.map(p => `- ${p.name} (₹${p.price})`).join("\n")
            : "No matching products found.";

        // 3. AI prompt
//         const prompt = `
// You are an AI shopping assistant.

// User query: ${text}

// Available products:
// ${productList}

// Rules:
// - Recommend best matching products
// - Be short and helpful
// - If no match, suggest alternatives
//         `;

        // 4. Get AI response
        const reply = productList;
console.log(reply);
        // 5. Save chat
        await Chat.create({
            user,
            message: text,
            response: reply
        });

        // 6. Send response
        res.json({
            reply,
            products
        });

    } catch (err) {
        console.error("API ERROR:", err);
        res.status(500).json({ error: err.message });
    }
});

// ---------------- START SERVER ----------------
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});