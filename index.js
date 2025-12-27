const { Client, GatewayIntentBits, Partials, DefaultWebSocketManagerOptions } = require("discord.js");
const loadCommands = require("./handlers/commandHandler");
const loadEvents = require("./handlers/eventHandler");
const client = new Client({ intents: Object.values(GatewayIntentBits), partials: Object.values(Partials) });
DefaultWebSocketManagerOptions.identifyProperties.browser = 'Discord iOS';

loadCommands(client);
loadEvents(client);

process.on("unhandledRejection", console.error);
process.on("uncaughtException", console.error);

client.login(process.env.DISCORD_TOKEN);