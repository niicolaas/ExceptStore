import {
  GuildMember,
  TextChannel,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} from "discord.js";
import Client from "../classes/client";

export default async (client: Client, guildMember: GuildMember) => {
  try {
    const autoRoleId = "1135018430471340145";
    await guildMember.roles.add(autoRoleId);

    const welcomeEmbed = new EmbedBuilder()
      .setTitle(`👑 Welcome to King Builds!`)
      .setDescription(
        `Welcome to the kingdom, ${guildMember}! We are thrilled to have you here.\n\nBefore you start exploring, make sure to visit our essential channels below:`,
      )
      .addFields(
        {
          name: `🛒 Official Store`,
          value: `Head over to <#1135023224250454158> to browse our high-quality builds or place an order.`,
        },
        {
          name: `📜 Server Rules`,
          value: `Please read through <#1135676168356495480> to understand our community guidelines.`,
        },
        {
          name: `🔔 Role Alerts`,
          value: `Select your notification preferences in <#1135677190340628500> so you never miss an update or product launch.`,
        },
      )
      .setThumbnail(guildMember.user.displayAvatarURL({ size: 1024 }))
      .setColor("#F1C40F")
      .setTimestamp();

    const buttonsRow = new ActionRowBuilder<ButtonBuilder>().addComponents(
      new ButtonBuilder()
        .setLabel("Visit Store")
        .setStyle(ButtonStyle.Link)
        .setURL(
          `https://discord.com/channels/${guildMember.guild.id}/1135023224250454158`,
        )
        .setEmoji("🛒"),
      new ButtonBuilder()
        .setLabel("Read Rules")
        .setStyle(ButtonStyle.Link)
        .setURL(
          `https://discord.com/channels/${guildMember.guild.id}/1135676168356495480`,
        )
        .setEmoji("📜"),
      new ButtonBuilder()
        .setLabel("Get Roles")
        .setStyle(ButtonStyle.Link)
        .setURL(
          `https://discord.com/channels/${guildMember.guild.id}/1135677190340628500`,
        )
        .setEmoji("🔔"),
    );
    (client.channels.cache.get(`1124384136849797130`) as TextChannel).send({
      content: `<@${guildMember.id}>`,
      embeds: [welcomeEmbed],
      components: [buttonsRow],
    });
  } catch (err) {
    console.error(err);
  }
};
