/**
 * True AI Service for Biomass mass balance analysis utilizing Google Gemini API.
 */
export const analyzeMassBalance = async (scenario) => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  
  if (!apiKey || apiKey === 'YOUR_GEMINI_API_KEY_HERE') {
    return {
      status: 'error',
      title: 'API Key Required',
      understanding: 'N/A',
      extraction: 'N/A',
      balanceCheck: 'N/A',
      conclusion: 'Please add your Google Gemini API Key to the .env.local file in the project root. The Vite development server must be restarted afterwards to enable true AI reasoning.'
    };
  }

  const promptText = `
You are an expert biochemical engineer AI assistant. 
The user has provided a fermentation scenario and potentially a question.
Scenario/Question: "${scenario}"

Analyze the input thoroughly:
1. Understand exactly what the user is asking.
2. Identify all chemical compounds (substrate, biomass, products, water, CO2) and their masses.
3. Perform a strict mass balance calculation based on the law of conservation of mass.

Respond ONLY with a valid JSON document conforming to this format:
{
  "status": "success" or "error",
  "title": "A short summary title of the result",
  "understanding": "Briefly state what you understood the user's scenario/intent to be.",
  "extraction": "List the extracted masses cleanly (e.g. Substrate: X g, Products: Y g).",
  "balanceCheck": "Explain the step-by-step mass balance calculation here.",
  "conclusion": "Provide the final answer to the user's specific question."
}
`;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: promptText }] }],
        generationConfig: {
          responseMimeType: "application/json"
        }
      })
    });

    if (!response.ok) {
      throw new Error('API Request Failed');
    }

    const data = await response.json();
    const resultText = data.candidates[0].content.parts[0].text;
    const resultJson = JSON.parse(resultText);

    return resultJson;
  } catch (error) {
    console.error(error);
    return {
      status: 'error',
      title: 'API Error',
      understanding: '',
      extraction: '',
      balanceCheck: '',
      conclusion: 'An error occurred while communicating with the Gemini API. Ensure your key is correct and valid.'
    };
  }
};
