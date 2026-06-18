import { ApplicationCommandType } from "discord.js";
import { Command } from "../../interfaces";
import cupomHandler from "../../handlers/cupomHandler";

export default {
  data: {
    name: "deletarcupom",
    aliases: ["deletecoupon"],
    description: "Delete active coupon",
    type: ApplicationCommandType.ChatInput,
    options: [
      {
        name: "cupom",
        description: "Coloque o nome do cupom",
        type: 3,
        required: true,
      },
    ],
  },
  permission: ["Administrator"],
  run: async (_client, interaction) => {
    const cupomName: string = interaction.options.getString("cupom");

    const cupomService = new cupomHandler();
    const coupon = await cupomService.getCupom(cupomName);

    if (!coupon)
      return await interaction.reply({
        content: `<:icons:1132362259805507774> Este cupom não existe!`,
      });

    await interaction.reply(
      `<:862857801038692353:1124067660846616656> O cupom **${coupon.cupom}** de **${coupon.discount}** foi deletado com sucesso!`
    );

    await cupomService.deleteCupom(cupomName);
  },
} as Command;
