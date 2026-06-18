import { EmbedBuilder, TextChannel, NewsChannel } from "discord.js";
import { Button } from "../../interfaces";
import { createTranscript } from "discord-html-transcripts";

export default {
  data: {
    id: "closeTicket",
  },
  run: async (client, interaction, _args) => {
    const successEmbed = new EmbedBuilder()
      .setDescription("The ticket will be closed in 10 seconds!")
      .setColor("#FF0000");

    await interaction.reply({ embeds: [successEmbed] });

    const transcript = await createTranscript(interaction.channel, {
      limit: -1,
      filename: `ticket-${interaction.user.username}.html`,
    });

    const transcriptEmbed = new EmbedBuilder()
      .setTitle(`${interaction.guild.name}'s Transcripts`)
      .addFields({ name: `Closed by`, value: `${interaction.user.username}` })
      .setColor("Aqua")
      .setTimestamp();

    const channel = await client.channels.fetch(`1172633728456065025`);

    if (channel instanceof TextChannel || channel instanceof NewsChannel) {
      await channel.send({ embeds: [transcriptEmbed], files: [transcript] });
    } else {
      console.error(
        `<#1172633728456065025> Channel is not a Text or News channel.`
      );
    }

    setTimeout(async () => {
      try {
        await interaction.channel.delete();
      } catch (err) {
        console.error(err);
        return;
      }
    }, 10000);
  },
} as Button;
