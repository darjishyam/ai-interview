const { GoogleGenerativeAI } = require("@google/generative-ai");

async function test() {
  console.log("Testing Gemini API...");
  try {
    const genAI = new GoogleGenerativeAI("AIzaSyBqcDm6BEsVBrMsSDWaeH9wdfoyU7-VJtU");
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent("Say hello!");
    console.log("SUCCESS! Response:", result.response.text());
  } catch (err) {
    console.error("FAILED!", err.message);
  }
}

test();
