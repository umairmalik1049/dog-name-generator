import { useState } from "react";
import OpenAI from "openai";

export const useDogApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const openai = new OpenAI({
    apiKey: import.meta.env.VITE_OPENAI_API_KEY,
    dangerouslyAllowBrowser: true,
  });

  const generateDogNames = async (prompt) => {
    console.log("::::::: API CALL :::::::"); // only to monitor API calls

    setLoading(true);
    setError(null);

    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        max_tokens: 300,
        temperature: 0.8,
      });

      const namesText = completion.choices[0].message.content;

      // Parse the numbered list of names
      const names = namesText
        .split("\n")
        .filter((line) => line.trim().match(/^\d+\./))
        .map((line) => line.replace(/^\d+\.\s*/, "").trim())
        .filter((name) => name.length > 0);

      return names;
    } catch (e) {
      const errorMessage = e.message || "Failed to generate dog names";
      setError(errorMessage);
      console.log("ERROR :: ", errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return [loading, error, generateDogNames];
};
