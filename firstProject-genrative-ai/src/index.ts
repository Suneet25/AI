import { loadEnv } from "./env";

loadEnv();

 type ModelOutput = {
    ok : boolean,
    model : String,
    message ?: String,
    provider : String
 }

 type OpenAIModelResponse ={
choices?:Array<{
    message?:{
        content?:string
    }
}>
 }

 
 type GeminiAIModelResponse ={
choices?:Array<{
    message?:{
        content?:string
    }
}>
 }


export const OpenAI = async () : Promise<ModelOutput>  =>{
  const url = "https://api.openai.com/v1/chat/completions";
  const model = "gpt-5.4-mini";
  const API_KEY = process.env.OPEN_AI_API_KEY;
  const data = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify(
        {
            "model":model,
            "messages":[
                {
                    "role":"user",
                    "content":"Hey can you please help me with all of my queries?"
                }
            ]
        }
    ),
  });
  if(!data?.ok) throw Error("Something went wrong please go through the API key once or please retry!")
const jsonData =await data.json() as OpenAIModelResponse;
const message = jsonData?.choices?.[0]?.message?.content;

 return {
    ok:true,
    model,
    message,
    provider:"openAI"
 }
}

export const GroqAI = async () : Promise<ModelOutput>  =>{
  const url = "https://api.groq.com/openai/v1/chat/completions";
  const model = "openai/gpt-oss-20b";
  const API_KEY = process.env.GROQ_API_KEY;
  const data = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify(
        {
            "model":model,
            "messages":[
                {
                    "role":"user",
                    "content":"Hey can you please help me with all of my queries?"
                }
            ]
        }
    ),
  });
  if(!data?.ok) throw Error("Something went wrong please go through the API key once or please retry!")
const jsonData =await data.json() as OpenAIModelResponse;
const message = jsonData?.choices?.[0]?.message?.content;

 return {
    ok:true,
    model,
    message,
    provider:"groqAI"
 }
}

export const GeminiAi = async (): Promise<ModelOutput> => {
  const model = "gemini-omni-1.1-flash";

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

  const API_KEY = process.env.GEMINI_API_KEY;

  const data = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": API_KEY!,
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            {
              text: "Hey can you please help me with all of my queries?",
            },
          ],
        },
      ],
    }),
  });

  if (!data.ok) {
    const error = await data.text();
    console.error("Gemini API Error:", error);

    throw new Error(
      "Something went wrong. Please check the API key or retry."
    );
  }

  const jsonData = await data.json();

  console.log("Gemini response:", jsonData);

  const message =
    jsonData?.candidates?.[0]?.content?.parts?.[0]?.text;

  return {
    ok: true,
    model,
    message,
    provider: "geminiAI",
  };
};


const myProvider = (provider:string) => {
  switch (provider) {
    case "openAI" : 
    return OpenAI();
    case "groqAI" : 
    return GroqAI();
    case "geminiAI" : 
    return GeminiAi();
    default:
       throw new Error("Unsupported provider")
  }
}

const main = async () => {
    const result = await myProvider("openAI");
    console.log("RESULT_FROM_GROQ",result);
    
}




main()