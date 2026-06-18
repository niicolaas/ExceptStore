export default async (interaction: any) => {
    if(interaction.channel.parentId !== '1141096667161034762') {
        return await interaction.reply({
            content: `<:icons:1132362259805507774> This channel is not a ticket!`
        })
    }

    await interaction.channel.permissionOverwrites.create(interaction.guild.roles.everyone, {
        2048: false
    })

    await interaction.reply({
        content: `<:862857801038692353:1124067660846616656> Ticket Locked!`
    })
}