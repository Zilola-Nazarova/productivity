import { Telegraf } from "telegraf";
import dotenv from "dotenv";

dotenv.config();

const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN);

bot.start((ctx) => ctx.reply("Welcome, Zilola!"));
bot.help((ctx) => ctx.reply("There're necessary instructions."));
bot.command('hello', (ctx) => ctx.reply("You've sent \"Hello\" command"));
bot.on("text", (ctx) => {
  const msg = ctx.message.text;
  ctx.reply("You've said " + msg);
});

bot.launch();