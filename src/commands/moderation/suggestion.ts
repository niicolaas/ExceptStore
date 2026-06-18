import { ApplicationCommandType, ButtonStyle, EmbedBuilder } from "discord.js";
import { Command } from "../../interfaces";
import { ActionRowBuilder, ButtonBuilder } from "discord.js";
import jConfig from "../../config/jConfig";

export default {
  data: {
    name: "suggestion",
    description: "Suggestion command to setup the suggestion message!",
    type: ApplicationCommandType.ChatInput,
    options: [],
  },
  permission: ["Administrator"],
  run: async (_client, interaction) => {
    const suggestionMessage = new EmbedBuilder()
      .setTitle(`<:Star_2:1124067865503465573> Community Suggestions`)
      .setDescription(`${jConfig.json.messages.suggestionDescription}`)
      .setColor("#32CD32")
      .setImage("https://skinmc.net/achievement/19/Got+an+Idea%3F/Make+your+suggestion");

    const suggestionBtn = new ButtonBuilder()
      .setCustomId(`suggestionBtn`)
      .setEmoji("<:livro:1124067809115246722>")
      .setStyle(ButtonStyle.Success)
      .setLabel("Make a Suggestion");

    await interaction.reply({
      embeds: [suggestionMessage],
      components: [new ActionRowBuilder().addComponents(suggestionBtn)],
    });
  },
} as Command;
