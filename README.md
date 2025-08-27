Cloud Support FAQ Chatbot
A chatbot built with Amazon Lex and Node.js, containerized with Docker, and deployed on Vercel. Answers AWS-related FAQs (e.g., "What is EC2?").
Technologies

Amazon Lex (V2)
Node.js, Express
Docker
Vercel

Setup

AWS Lex:
Create a bot named CloudSupportBot in Lex V2 (us-west-2).
Add AwsFaq intent with utterances like "What is EC2?".
Build and test in Lex console.


Node.js App:
Install dependencies: npm install.
Create .env with AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_REGION, LEX_BOT_ID, LEX_BOT_ALIAS_ID.
Test locally: node app.js.


Docker:
Build: docker build -t cloud-support-chatbot ..
Run: docker-compose up.


Vercel:
Push to GitHub and deploy via Vercel.
Add environment variables in Vercel dashboard.



Screenshots

Chat interface: 
Lex console: 

Troubleshooting

Issue: Lex returns "Access Denied."
Solution: Verify IAM user has AmazonLexFullAccess policy.

Live Demo