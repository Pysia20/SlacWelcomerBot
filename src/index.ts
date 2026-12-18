import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event("member_joined_channel", async ({event, say}) => {
        if(event.channel == process.env.channel_id) {
            await say(`I welcome <@${event.user}>... you should feel honored`)
        }
    });

    app.message('welcome', async ({ message, say }) => {
    if (
        message.subtype === undefined ||
        message.subtype === 'bot_message' ||
        message.subtype === 'file_share' ||
        message.subtype === 'thread_broadcast'
    ) {
        const choice = Math.floor(Math.random() * 3);
        switch (choice) {
            case 0:
                await say(`<@${message.user}>... only I can welcome people here :triumph:`);
                break;
            case 1:
                await say(`but... what is my purpuse then?`);
                break;
            case 2:
                await say(`<@${message.user}> YOU CAN'T DO THIS TO ME!`);
                break;
            default:
                await say(`guh?`);
                break;
        }
    }
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info("Ready to welcome")
})();
