

const AskLLM = async(prompt)=> {
    return `The answer of [${prompt}]`
}

const prompt = async(question) => {
    const summary = await AskLLM(`Summary this ${question}`);
    const translatedText =await AskLLM(`Translate to Hindi ${summary}`);
    const answer =await AskLLM(`Format is ${translatedText}`);

    return answer;
}


const chainLLM =  await prompt("What is the AQI in my city ?")
console.log("ANS",chainLLM);

