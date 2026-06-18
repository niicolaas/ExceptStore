import { EmbedBuilder, TextChannel, NewsChannel } from "discord.js";
import { Button } from "../../interfaces";
import { createTranscript } from "discord-html-transcripts";
import jConfig from "../../config/jConfig";

export default {
  data: {
    id: "closeTicket",
  },
  run: async (client, interaction, _args) => {
    const successEmbed = new EmbedBuilder()
      .setDescription("Este ticket vai ser fechado em 10 segundos!")
      .setColor("#FF0000");

    await interaction.reply({ embeds: [successEmbed] });

    const transcript = await createTranscript(interaction.channel, {
      limit: -1,
      filename: `ticket-${interaction.user.username}.html`,
    });

    const transcriptEmbed = new EmbedBuilder()
      .setTitle(`Transcrição do ticket de ${interaction.guild.name}`)
      .addFields({ name: `Fechado por`, value: `${interaction.user.username}` })
      .setColor("Aqua")
      .setTimestamp();

    const channel = await client.channels.fetch(`${jConfig.json.channels.ticketsLogChannel}`);

    if (channel instanceof TextChannel || channel instanceof NewsChannel) {
      await channel.send({ embeds: [transcriptEmbed], files: [transcript] });
    } else {
      console.error(
        `<#${jConfig.json.channels.ticketsLogChannel}> Channel is not a Text or News channel.`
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
