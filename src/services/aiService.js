const openai = require("../config/openai");

async function sendMessageToOpenAI(message) {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "Você é um assistente útil para alunos." },
        { role: "user", content: message }
      ],
    });
    return response.choices[0].message.content;
  } catch (error) {
    console.error("Erro OpenAI:", error);
    return "Não consegui processar sua pergunta.";
  }
}

module.exports = { sendMessageToOpenAI };
