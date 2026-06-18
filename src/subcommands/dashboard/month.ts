import mongoose from 'mongoose';
import '../../models/StoreData';
import { EmbedBuilder } from 'discord.js';
const StoreData = mongoose.model("storedatakingbuilds");

export default async (interaction: any, month: number) => {

    var months = ["jan", "feb", "mar", "apr", "may", "jun", "july", "aug", "sep", "oct", "nov", "dec"];
    var date = new Date();
    var year = date.getFullYear();

    const dashboardPanel = new EmbedBuilder()
        .setTitle(`<a:diamante:1131013487678718022> King Build's Panel`)
        .setDescription(`This is the Store informations, see your purchases and money earned in this month!`)
        .setColor(`#00FFFF`)
        .setThumbnail(interaction.guild.iconURL())
        .setImage('https://bs-uploads.toptal.io/blackfish-uploads/components/seo/content/og_image_file/og_image/1308401/0823-DashboardDesign-Dan-Social-e319a5a8a7ceb75b9e5010740700d409.png')
        .setTimestamp();

    StoreData.findOne({ year: year, month: month }).then(async (data) => {

        if (!data)
            data = await StoreData.create({ year: year, month: month });

        dashboardPanel.setFields(
            { name: `<:Dinheiro:1132363035290374154> Money Earned: `, value: `$${data.totalearned}`, inline: true },
            { name: `<:Sugesto:1132363314849120376> Purchases: `, value: `${data.purchases}`, inline: true },
            { name: ` `, value: ` ` },
            { name: `<:datalimite:1124068221750878239> Data: `, value: `${months[month]}/${year}` }
        )

        await interaction.reply({ embeds: [dashboardPanel] })

    }).catch((err) => {
        console.log(err);
    })

}