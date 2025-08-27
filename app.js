const express = require('express');
const { LexRuntimeV2Client, RecognizeTextCommand } = require('@aws-sdk/client-lex-runtime-v2');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(express.static('public'));

// AWS Lex client configuration
const lexClient = new LexRuntimeV2Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
  }
});

// Chat endpoint
app.post('/chat', async (req, res) => {
  const userMessage = req.body.message;
  const params = {
    botId: process.env.LEX_BOT_ID,
    botAliasId: process.env.LEX_BOT_ALIAS_ID,
    localeId: 'en_US',
    sessionId: 'test-session-' + Date.now(),
    text: userMessage
  };

  try {
    const command = new RecognizeTextCommand(params);
    const lexResponse = await lexClient.send(command);
    const botMessage = lexResponse.messages ? lexResponse.messages[0].content : 'Sorry, no response.';
    res.json({ message: botMessage });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ message: 'Error connecting to Lex' });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});