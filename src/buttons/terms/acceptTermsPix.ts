import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder,
} from "discord.js";
import { Button } from "../../interfaces";
import { config } from "dotenv";
import pixPaymentCreate from "../../listeners/pixPaymentCreate";

config();

export default {
  data: {
    id: "acceptTermsPix",
  },
  run: async (client, interaction, args) => {
    const price = Number(args[0]);

    const buyEmbedMessage = new EmbedBuilder()
      .setTitle("Ticket de compra por Pix")
      .setDescription(
        "Este é o seu ticket, você selecionou o método de pagamento por **Pix**, só aceitar os termos e efetuar o pagamento e esperar ele ser aprovado!"
      )
      .setFields({
        name: `<:pix:1173790150506070126> E-Mail: `,
        value: `${process.env.MP_EMAIL}`,
      })
      .setColor("#00FFFF")
      .setThumbnail(
        interaction.user.displayAvatarURL({ dynamic: true, size: 1024 })
      )
      .setTimestamp();

    const closeTicket = new ButtonBuilder()
      .setCustomId("closeTicket")
      .setLabel("Fechar Ticket")
      .setEmoji("<:Desligado:1123390698528452689>")
      .setStyle(ButtonStyle.Danger);

    await interaction.channel.send({
      content: `<:Parceria:1132363167914283090> O usuário ${interaction.user} aceitou os termos de serviço com sucesso!`,
    });
    await interaction.update({
      embeds: [buyEmbedMessage],
      components: [new ActionRowBuilder().setComponents(closeTicket)],
    });

    await pixPaymentCreate(client, interaction, price, args[1]);
  },
} as Button;
