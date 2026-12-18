import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!
});

(async () => {
    app.event("member_joined_channel", async ({event, say, client, context}) => {
        const welcome = async () => {
            const msg = await say(`I welcome <@${event.user}>... you should feel honored`);
            if (msg.ts && msg.channel) {
                await client.reactions.add({
                channel: msg.channel,
                timestamp: msg.ts,
                name: "partying_face",
            });
            }
        }

        if(event.channel == process.env.CHANNEL_ID!) {
            if (event.user == context.botUserId) {
                await say(`Do not welcome me... I am the one who welcomes!`);
            } else {
                await welcome();
            }
        }
    });

    app.message(/^(hi|hello|hey|welcome|greetings|howdy).*/, async ({ message, client, say }) => {
    if (
        message.subtype === undefined ||
        message.subtype === 'bot_message' ||
        message.subtype === 'file_share' ||
        message.subtype === 'thread_broadcast'
    ) {
        const choice = Math.floor(Math.random() * 3);
        const react = async (msg: string) => {
            await say(msg);
            await client.reactions.add({
                channel: message.channel,
                timestamp: message.ts,
                name: "face_with_raised_eyebrow",
            });
        }
        switch (choice) {
            case 0:
                await react(`<@${message.user}>... only I can welcome people here :triumph:`);
                break;
            case 1:
                await react(`but... what is my purpose then?`);
                break;
            case 2:
                await react(`<@${message.user}> YOU CAN'T DO THIS TO ME!`);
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
