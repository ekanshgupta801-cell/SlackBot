import { App } from "@slack/bolt";
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";


config();

const receiver = new VercelReceiver

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_BOT_SECRET!,
  receiver,
  deferInitialization: true,
});


  app.event("member_joined_channel", async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
      await say(`Welcome <@${event.user}>!`);
    }
  });

  app.message(/omerta/i, async ({ message, say }) => {
    if (message.subtype) return;

    await say(
      `🎉 You found the codeword, <@${message.user}>! I'm gonna make you an offer you can't refuse.`
    );
  });

  app.message(/^(hi|hello|hey)\b/i, async ({ message, client, say }) => {
    if (message.subtype || message.channel !== process.env.CHANNEL_ID) return;

    await client.reactions.add({
      channel: message.channel,
      timestamp: message.ts,
      name: "wave",
    });

    await say({
      text: `<@${message.user}>! It's strictly business`,
      thread_ts: message.ts,
    });
  });

export default {fetch: receiver.fetch };
