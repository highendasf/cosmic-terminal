import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();

app.use(cors()); // IMPORTANT for mobile/browser
app.use(express.json());

app.post("/api/ai", async (req, res) => {

  const message = req.body.message;

  try {

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer YOUR_API_KEY"
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        messages: [
          {
            role: "system",
            content: "You are a cosmic hacker AI inside a terminal game."
          },
          {
            role: "user",
            content: message
          }
        ]
      })
    });

    const data = await response.json();

    res.json(data);

  } catch (err) {

    res.json({
      choices: [{
        message: {
          content: "AI SERVER ERROR"
        }
      }]
    });

  }

});

app.listen(3000, () => {
  console.log("AI SERVER RUNNING");
});