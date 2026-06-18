import { Message, TextChannel } from "discord.js";
import Client from "../classes/client";

export default async (client: Client, message: Message) => {
  if (message.content == `<@${client.user?.id}>`) {
    (message.channel as TextChannel).send({
      content: `:coffee: ${message.author} *Hello, I am an Assistant Bot! Use /help to see the commands, I hope to help you a lot! Creator's Discord: yexcept`,
    });
  }
  if (message.author.bot) return;
  if (message.channel.type !== 0) return;
};
