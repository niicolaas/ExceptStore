import { createTranscript } from "discord-html-transcripts";
import { EmbedBuilder, NewsChannel, TextChannel } from "discord.js";
import jConfig from "../../config/jConfig";

export default async (client: any, interaction:any) => {

    const successEmbed = new EmbedBuilder()
            .setDescription('Este ticket vai fechar em 10 segundos!')
            .setColor("#FF0000");

        interaction.deferReply();
        interaction.deleteReply();

        await interaction.channel.send({ embeds: [successEmbed] })

        const transcript = await createTranscript(interaction.channel, {
            limit: -1,
            filename: `purchase-${interaction.user.username}.html`,
        });

        const transcriptEmbed = new EmbedBuilder()
            .setTitle(`${interaction.guild.name}'s Transcripts`)
            .addFields(
                { name: `Closed by`, value: `${interaction.user.username}` }
            )
            .setColor('Aqua')
            .setTimestamp()

        const channel = await client.channels.fetch(jConfig.json.logs.log_channel_id);

        if (channel instanceof TextChannel || channel instanceof NewsChannel) {
            await channel.send({ embeds: [transcriptEmbed], files: [transcript] });
        } else {
            console.error(`<#1172633728456065025> Channel is not a Text or News channel.`);
        }

        setTimeout(async () => {
            try {
                await interaction.channel.delete();
            } catch (err) {
                console.error(err)
                return;
            }
        }, 10000)
    
}