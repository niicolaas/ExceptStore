import { EmbedBuilder, User } from "discord.js";
import clientHandler from "../../handlers/customerHandler";

export default async (interaction: any, user: User) => {
  const clientEmbed = new EmbedBuilder()
    .setTitle(
      `<:members:1132350885201195008> ${user.username}'s Profile`
    )
    .setDescription(`Store profile and account history for ${user.username}.`)
    .setThumbnail(user.displayAvatarURL({ size: 1024 }))
    .setColor("Aqua")
    .setTimestamp()
    .setFooter({ 
      text: `Requested by ${interaction.user.username}`, 
      iconURL: interaction.user.displayAvatarURL() 
    });

  try {
    const clientService = new clientHandler();

    let client = await clientService.getCustomerById(user.id);

    if (!client) client = await clientService.createCustomer(user.id);

    clientEmbed.addFields(
      {
        name: `<:nitroboost:1132362977597718528> Customer Rank`,
        value: `\`${client.rank}\``,
        inline: true
      },
      {
        name: `<:livro:1124067809115246722> Total Purchases`,
        value: `\`${client.boughts}\``,
        inline: true
      },
      {
        name: `<:Dinheiro:1132363035290374154> Money Spent`,
        value: `\`$${client.moneyInvested}\``,
        inline: true
      }
    );

    await interaction.reply({ embeds: [clientEmbed] });
  } catch (error) {
    console.log(error);
  }
};
