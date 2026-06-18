import {
  ActionRowBuilder,
  Client,
  EmbedBuilder,
  StringSelectMenuBuilder,
  TextChannel,
} from "discord.js";
import jConfig from "../config/jConfig";

export default class ticketHandler {
  async verifyIfUserHasOpenedTicket(
    interaction: any,
    client: Client,
    args: any
  ) {
    const guild = await client.guilds.cache.get(interaction.guild.id);

    if (!guild) return;

    const guildChannels = await guild.channels.fetch();

    const ticketChannel = (await client.channels.fetch(
      jConfig.json.channels.ticketChannel
    )) as TextChannel;

    const errorMessage =
      "<:Desligado:1123390698528452689> You already have a ticket opened! Close the actual ticket to open other.";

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

    for (const [_channelId, channel] of guildChannels) {
      if (!channel || !(channel instanceof TextChannel)) continue; // Ensure it's a TextChannel
      if (channel.name.includes("ticket")) {
        let ticketOwnerId = channel.topic;
        if (ticketOwnerId === interaction.user.id) {
          ticketChannel.messages.fetch(args[0]).then(async (message: any) => {
            message.edit({ embeds: [embed] }).then(async (msg: any) => {
              menu.setCustomId(`ticketCreate-${msg.id}`);
              await msg.edit({
                components: [new ActionRowBuilder().addComponents(menu)],
              });
            });
          });
          interaction.reply({ content: `${errorMessage}`, ephemeral: true });
          return;
        }
      }
    }
  }
}
