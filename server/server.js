const express = require("express");
const cors = require("cors");
const axios = require("axios");
const { YoutubeTranscript } = require("youtube-transcript");
require("dotenv").config();

const app = express();

app.use(cors());

app.get("/recipe/:dish", async (req, res) => {
  try {
    const dish = req.params.dish;

    // SEARCH YOUTUBE
    const yt = await axios.get("https://www.googleapis.com/youtube/v3/search", {
      params: {
        part: "snippet",
        q: `${dish} recipe`,
        key: process.env.YOUTUBE_API,
        maxResults: 5,
        type: "video",
      },
    });

    let transcript = "";
    let videoId = "";

    for (const item of yt.data.items) {
      try {
        const tempVideoId = item.id.videoId;

        const transcriptData =
          await YoutubeTranscript.fetchTranscript(tempVideoId);

        transcript = transcriptData.map((t) => t.text).join(" ");

        videoId = tempVideoId;

        console.log("Transcript success:", tempVideoId);

        break;
      } catch (err) {
        console.log("Transcript failed:", item.id.videoId);
      }
    }

    if (!transcript) {
      return res.status(500).json({
        error: "No transcript found",
      });
    }

    const prompt = `
Convert this cooking transcript into:

1. Recipe Name
2. Ingredients
3. Step-by-step instructions
4. Cooking tips

Transcript:
${transcript}
`;

    // huggingface inference
    const hf = await axios.post(
      "https://router.huggingface.co/hf-inference/models/facebook/bart-large-cnn",
      {
        inputs: prompt,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.HF_TOKEN}`,
        },
      },
    );

    const text = hf.data?.[0]?.generated_text || "Could not generate recipe";

    res.json({
      videoId,
      recipe: text,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      error: "Something went wrong",
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
