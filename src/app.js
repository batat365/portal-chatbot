const express = require("express");
const bodyParser = require("body-parser");
const chatRoutes = require("./routes/chatRoutes");

const app = express();
app.use(bodyParser.json());
app.use("/chat", chatRoutes);

app.get("/", (req, res) => res.send("🚀 Servidor do chatbot rodando!"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
