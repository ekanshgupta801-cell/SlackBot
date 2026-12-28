import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: (process.env.SLACK_BOT_SECRET || process.env.SLACK_SIGNING_SECRET)!,
});

(async () => {
  // 1. Welcome new members
  app.event("member_joined_channel", async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
      await say(`Welcome <@${event.user}>!`);
    }
  });

  // 2. Codeword listener
  app.message(/omerta/i, async ({ message, say }) => {
    if (message.subtype) return;
    await say(
      `🎉 You found the codeword, <@${message.user}>! I'm gonna make you an offer you can't refuse.`
    );
  });

  // 3. Greeting auto-react & thread reply
  app.message(/^(hi|hello|hey)\b/i, async ({ message, client, say }) => {
    if (message.subtype || message.channel !== process.env.CHANNEL_ID) return;

    try {
      await client.reactions.add({
        channel: message.channel,
        timestamp: message.ts,
        name: "wave",
      });
    } catch (error) {
      console.error("Failed to add reaction:", error);
    }

    await say({
      text: `<@${message.user}>! It's strictly business`,
      thread_ts: message.ts,
    });
  });

  await app.start(Number(process.env.PORT) || 3000);
  app.logger.info("Your Slack Bot is Running");
})();
