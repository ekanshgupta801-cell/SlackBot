 Slack Welcome Bot

A TypeScript Slack bot built with @slack/bolt that welcomes new channel members, responds to a secret codeword, and greets members in threads.

✨ Features

• Channel Welcome Messages: Automatically tags and welcomes new users (member_joined_channel) when they join the configured channel.
• Secret Codeword Listener: Listens for the codeword (omerta, case-insensitive) and replies with a custom message.
• Greeting Auto-Reaction & Thread Reply: Reacts with :wave: (👋) and replies in a thread whenever someone says hi, hello, or hey in the welcome channel.

🛠️ Tech Stack

• Runtime & Language: Node.js, TypeScript (tsx)
• Framework: @slack/bolt
• Configuration: dotenv

📂 Project Structure

Show Code
Download diagram SVG

🚀 Setup & Running Locally

1. Install dependencies:bash
npm install
Use code with caution.
2. Create a .env file in the root directory:env
SLACK_BOT_TOKEN=xoxb-your-bot-token
SLACK_BOT_SECRET=your-signing-secret
CHANNEL_ID=C0123456789
PORT=3000
Use code with caution.
3. Configure Slack App Permissions:
	• Bot Token Scopes: chat:write, channels:history, reactions:write
	• Bot Events: member_joined_channel, message.channels
4. Start the bot in development mode:bash
npm run dev
Use code with caution.
