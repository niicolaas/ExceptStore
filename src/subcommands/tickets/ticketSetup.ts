import {
  ActionRowBuilder,
  Client,
  EmbedBuilder,
  NewsChannel,
  StringSelectMenuBuilder,
  TextChannel,
} from "discord.js";
import jConfig from "../../config/jConfig";

export default async (client: Client, interaction: any) => {
  const embed = new EmbedBuilder()
    .setTitle(`<:Star_2:1124067865503465573> Ticket Central`)
    .setDescription(`${jConfig.json.messages.ticketDescription}`)
    .setFields({
      name: "<:developer:1124067840698359970> Escolha uma opção:",
      value: `<:livro:1124067809115246722> Dúvida \n <:esmeralda:1124067938585030666> Orçamento`,
    })
    .setImage("https://i.imgur.com/Q6oAYKe.png")
    .setColor("#00FFFF")
    .setFooter({
      text: `Atendimento das 14h às 21h (Horário de Brasília) — Exceto feriados, sábados e domingos`,
    });

  const menu = new StringSelectMenuBuilder()
    .setPlaceholder("Selecione o tipo de atendimento")
    .setOptions(
      {
        label: `Dúvida`,
        description: "Tire suas dúvidas conosco",
        value: `duvidaOption`,
        emoji: "<:livro:1124067809115246722>",
      },
      {
        label: `Orçamento`,
        description: "Solicite um orçamento",
        value: `orcamentoOption`,
        emoji: "<:esmeralda:1124067938585030666>",
      }
    );

  interaction.deferReply();

  let ticketChannel;
  try {
    ticketChannel = await client.channels.fetch(
      jConfig.json.channels.ticketChannel
    );
  } catch (err) {
    console.error(`Erro ao buscar o canal de ticket: ${err}`);
    return;
  }

  if (!ticketChannel) return;

  if (
    ticketChannel instanceof TextChannel ||
    ticketChannel instanceof NewsChannel
  ) {
    await ticketChannel.send({ embeds: [embed] }).then(async (msg) => {
      menu.setCustomId(`ticketCreate-${msg.id}`);
      await msg.edit({
        components: [
          new ActionRowBuilder<StringSelectMenuBuilder>().addComponents(menu),
        ],
      });
    });
  } else {
    console.error(
      `O canal ${ticketChannel.id} não é um canal de texto ou de notícias.`
    );
  }
};
