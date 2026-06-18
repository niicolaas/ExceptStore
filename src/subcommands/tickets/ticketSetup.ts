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
      name: "<:developer:1124067840698359970> Choose one: ",
      value: `<:esmeralda:1124067938585030666> Comissions \n <:livro:1124067809115246722> Support \n <:cenoura:1124067907169701979> Verify Purchase`,
    })
    .setColor("#00FFFF")
    .setFooter({
      text: `Service from 2 pm to 9 pm, hour of Brasília Brazil (Except on holidays, Sundays and Saturdays)`,
    });

  const menu = new StringSelectMenuBuilder()
    .setPlaceholder("Choose one ticket option")
    .setOptions(
      {
        label: `Comissions`,
        description: "Click to confirm",
        value: `comissionOption`,
        emoji: "<:esmeralda:1124067938585030666>",
      },
      {
        label: `Support`,
        description: "Click to confirm",
        value: `supportOption`,
        emoji: "<:livro:1124067809115246722>",
      },
      {
        label: `Verify purchase`,
        description: "Click to confirm",
        value: `verifyPurchaseOption`,
        emoji: "<:cenoura:1124067907169701979>",
      }
    );

  interaction.deferReply();

  const ticketChannel = await client.channels.fetch(
    jConfig.json.channels.ticketChannel
  );

  if (ticketChannel == undefined) return;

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
      `O canal <@${ticketChannel.id}> não é um canal de textou ou de noticias.`
    );
  }
};
