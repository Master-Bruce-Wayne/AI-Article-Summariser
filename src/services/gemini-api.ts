import { GoogleGenAI } from "@google/genai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey:apiKey });

export const fetchAPIdata = async (
    inputText: string,
    depth: string
): Promise<string> => {
    
    try{
        const prompt = `
            Summarise the given text or article in ${depth} managing the word limits according to the depth itself. 
            ${inputText.substring(0,5000)} 
        `;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });

        if(!response || !response.text) { return "Could not generate summary"; }
        const outputText=response.text;
        return outputText;
    }
    catch(err) {
        console.log(err);
        return "Something gone wrong in api calling..."
    }
}
