require("dotenv").config()
const express = require("express");
const cors = require("cors");
//const dotenv = require("dotenv");
const connectdb = require('./config/db');
const jobrouter = require("./routes/jobRoutes");
const userrouter=require("./routes/userRoutes");
const paymentrouter=require("./routes/paymentRoutes")
const axios=require("axios")
//dotenv.config();
const app = express();
connectdb();

app.use(cors());
app.use(express.json());
app.use("/uploads",express.static("upload"));
app.use("/api/jobs",jobrouter);
app.use("/api/auth",userrouter);
app.use("/api/payments",paymentrouter);
app.get('/',(req,res)=>{
    res.send("api is working");
});

//ai intregation
app.post("/api/ai/chat", async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) return res.status(400).json({ message: "prompt required" });

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: process.env.GROQ_MODEL || "llama-3.1-8b-instant",
        messages: [
          { role: "system", content: "You are a helpful assistant." },
          { role: "user", content: prompt },
        ],
        temperature: 0.7,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    const reply = response.data?.choices?.[0]?.message?.content || "";
    return res.json({ reply });
  } catch (err) {
    const msg =
      err?.response?.data?.error?.message ||
      err?.response?.data?.message ||
      err.message;
    return res.status(500).json({ message: msg });
  }
});


const port = process.env.PORT||5800;
app.listen(port,()=>{
    console.log("server is running port 5800");
});