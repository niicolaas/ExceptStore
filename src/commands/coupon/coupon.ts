import { ApplicationCommandType, EmbedBuilder } from "discord.js";
import { Command } from "../../interfaces";
import cupomHandler from "../../handlers/cupomHandler";

export default {
  data: {
    name: "cupom",
    aliases: ["coupon"],
    description: "See the coupon active",
    type: ApplicationCommandType.ChatInput,
    options: [],
  },
  permission: ["Administrator"],
  run: async (_client, interaction) => {
    const cupomService = new cupomHandler();

    const coupons = await cupomService.getCupomList();

    if (!coupons)
      return await interaction.reply({
        content: `<:error:1132362855233101934> Não existe nenhum cupom ativo.`,
        ephemeral: true,
      });
    else if (coupons?.length <= 0)
      return await interaction.reply({
        content: `<:error:1132362855233101934> Não existe nenhum cupom ativo.`,
        ephemeral: true,
      });

    const ms = await import("parse-ms");

    const cupomEmbed = new EmbedBuilder()
      .setTitle("<:Star_2:1124067865503465573> Kings Build - Cupom")
      .setDescription(`Aqui está um cupom ativo atualmente em nossa loja.`)
      .setColor("#00FF00");

    for (var i = 0; i < coupons.length; i++) {
      const timeleft = ms.default(
        coupons[i].timecreated - (Date.now() - coupons[i].duration)
      );

      cupomEmbed.addFields({
        name: `Cupom: `,
        value: `${coupons[i].cupom} | ${coupons[i].discount}% | ${timeleft}`,
      });
    }

    await interaction.reply({
      embeds: [cupomEmbed],
    });
  },
} as Command;
