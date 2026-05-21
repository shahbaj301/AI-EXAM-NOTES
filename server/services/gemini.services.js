
const Gemini_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent";

const extractJsonText = (text) => {
  const cleanText = text
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();

  const firstArray = cleanText.indexOf("[");
  const firstObject = cleanText.indexOf("{");

  let start = -1;
  let closeChar = "";

  if (firstArray !== -1 && (firstObject === -1 || firstArray < firstObject)) {
    start = firstArray;
    closeChar = "]";
  } else if (firstObject !== -1) {
    start = firstObject;
    closeChar = "}";
  }

  if (start === -1) {
    return cleanText;
  }

  const end = cleanText.lastIndexOf(closeChar);
  return end === -1 ? cleanText.slice(start) : cleanText.slice(start, end + 1);
};

const parseGeminiJson = (text) => {
  const jsonText = extractJsonText(text);

  try {
    return JSON.parse(jsonText);
  } catch (error) {
    throw new Error(`Invalid JSON returned from Gemini: ${error.message}`);
  }
};

export const generateGeminiResponse = async (prompt) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY is not configured");
    }

    const response = await fetch(`${Gemini_URL}?key=${process.env.GEMINI_API_KEY}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
        generationConfig: {
          responseMimeType: "application/json",
        },
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      throw new Error(`Gemini request failed (${response.status}): ${errorBody}`);
    }

    const data = await response.json();

    const text = data.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || "")
      .join("")
      .trim();

    if (!text) {
      throw new Error("No text returned from Gemini");
    }

    return parseGeminiJson(text);
  } catch (error) {
    console.error("Gemini Fetch Error:", error.message);
    throw error;
  }
};
