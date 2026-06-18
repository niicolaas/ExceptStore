import { EmbedBuilder, User } from "discord.js";
import clientHandler from "../../handlers/customerHandler";

export default async (interaction: any, user: User) => {
  const clientEmbed = new EmbedBuilder()
    .setTitle(
      `<:members:1132350885201195008> Perfil de ${user.username}`
    )
    .setDescription(`Perfil da loja e histórico de conta de ${user.username}.`)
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
        name: `<:nitroboost:1132362977597718528> Rank de Cliente`,
        value: `\`${client.rank}\``,
        inline: true
      },
      {
        name: `<:livro:1124067809115246722> Total de Compras`,
        value: `\`${client.boughts}\``,
        inline: true
      },
      {
        name: `<:Dinheiro:1132363035290374154> Valor investido`,
        value: `\`$${client.moneyInvested}\``,
        inline: true
      }
    );

    await interaction.reply({ embeds: [clientEmbed] });
  } catch (error) {
    console.log(error);
  }
};
