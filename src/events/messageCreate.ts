import { Message, TextChannel } from "discord.js";
import Client from "../classes/client";
import jConfig from "../config/jConfig";

export default async (client: Client, message: Message) => {
  if (message.content == `<@${client.user?.id}>`) {
    const msgContent = jConfig.json.messages.mentionBotMessage.replace('%author%', `${message.author}`);
    (message.channel as TextChannel).send({
      content: msgContent,
    });
  }
  if (message.author.bot) return;
  if (message.channel.type !== 0) return;
};
