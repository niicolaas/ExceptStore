import { EmbedBuilder, NewsChannel, TextChannel } from "discord.js";
import { Modal } from "../../interfaces";

export default {
  data: {
    id: "suggestionModal",
  },
  run: async (client, interaction) => {
    const user = interaction.user;
    const suggestionInput =
      interaction.fields.getTextInputValue("suggestionInput");

    if (suggestionInput.length >= 400)
      return await interaction.reply({
        content: `Your suggestion length is **${suggestionInput.length}** and the limit is **120**.`,
        ephemeral: true,
      });

    const channel = await client.channels.fetch("1135676530975068231");

    const userName = user.username
      .toLowerCase()
      .replace(/ /g, "-")
      .replace(/[^a-z0-9-]/g, "")
      .substring(0, 20);

    if (channel instanceof TextChannel || channel instanceof NewsChannel) {
      const suggestionMsg = new EmbedBuilder()
        .setTitle(`<:livro:1124067809115246722> Suggestion's`)
        .setDescription(`${suggestionInput}`)
        .setColor("#FFFF55")
        .setThumbnail(`${user.displayAvatarURL({ size: 1024 })}`)
        .setImage(`https://skinmc.net/achievement/11/Suggestion+By/${userName}`)
        .setTimestamp();

      await interaction.reply({
        content: `<:icons:1132362259805507774> You send your suggestion with success! See your suggestion on: <#1135676530975068231>`,
        ephemeral: true,
      });

      await channel.send({ embeds: [suggestionMsg] }).then(async (msg) => {
        msg.react("<:head_check_verde:1511185101504118844>");
        msg.react("<:no:1511181414748524594>");
      });
    }
  },
} as Modal;
