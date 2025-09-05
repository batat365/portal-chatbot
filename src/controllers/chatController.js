const { sendMessageToOpenAI } = require("../services/aiService");
const studentService = require("../services/studentService");

async function handleChat(req, res) {
  const { message, alunoId } = req.body;

  try {
    let responseText;

    if (message.toLowerCase().includes("matérias")) {
      responseText = `Você está cursando: ${studentService.getMaterias(alunoId).join(", ")}`;
    } else if (message.toLowerCase().includes("boletim")) {
      responseText = `Seu boletim: ${JSON.stringify(studentService.getBoletim(alunoId))}`;
    } else {
      responseText = await sendMessageToOpenAI(message);
    }

    res.json({ reply: responseText });
  } catch (error) {
    console.error(error);
    res.status(500).json({ reply: "Ocorreu um erro ao processar sua pergunta." });
  }
}

module.exports = { handleChat };
