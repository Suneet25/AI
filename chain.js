

const summarize = (text) => {
return `Summary is ${text}`;
}
const translate = (text) => {
return `Translation is ${text}`;
}
const format = (text) => {
return `Format is ${text}`;
}

const prompt = (question) => {
    const summary =  summarize(question);
    const translatedText = translate(summary);
    const answer = format(translatedText);

    return answer;
}


const chainLLM =  prompt("What is the AQI in my city ?")
console.log("ANS",chainLLM);

