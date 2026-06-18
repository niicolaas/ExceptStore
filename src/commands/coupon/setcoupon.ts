import { ApplicationCommandType } from "discord.js";
import { Command } from "../../interfaces";
import cupomHandler from "../../handlers/cupomHandler";

export default {
  data: {
    name: "definircupom",
    aliases: ["setcoupon"],
    description: "Set the coupon",
    type: ApplicationCommandType.ChatInput,
    cooldown: 3000,
    options: [
      {
        name: "cupom",
        description: "Coloque o nome do cupom",
        type: 3,
        required: true,
      },
      {
        name: "desconto",
        description: "Desconto do cupom(apenas números)",
        type: 10,
        required: true,
      },
      {
        name: "tempo",
        description: "Duração do cupom",
        type: 3,
        required: true,
      },
    ],
  },
  permission: ["Administrator"],
  run: async (_client, interaction) => {
    const cupomName: string = interaction.options.getString("cupom");
    const discount: number = interaction.options.getNumber("desconto");
    const duration: string = interaction.options.getString("tempo");

    try {
      const cupomService = new cupomHandler();

      const cupomVerify = await cupomService.getCupom(cupomName);

      if (cupomVerify)
        return interaction.reply({
          content: `<:error:1132362855233101934> Já existe um cupom com este nome!`,
        });

      var timeout: number;

      if (duration.toString().toLowerCase().includes("d")) {
        timeout =
          86400000 *
          parseInt(duration.toString().toLowerCase().replace("d", ""));
      } else if (duration.toString().toLowerCase().includes("w")) {
        timeout =
          604800000 *
          parseInt(duration.toString().toLowerCase().replace("w", ""));
      } else if (duration.toString().toLowerCase().includes("m")) {
        timeout =
          2592000000 *
          parseInt(duration.toString().toLowerCase().replace("m", ""));
      } else {
        return interaction.reply({
          content: `<:icons:1132362259805507774> ${interaction.user} Tempo inválido! Use o formato: 1d(1 dia), 1d(1 semana), 1d(1 mês)`,
          ephemeral: true,
        });
      }

      await cupomService.createCupom(cupomName, discount, Date.now(), timeout);

      await interaction.reply({
        content: `<:discount:1124068160316899458> O cupom **${cupomName}** de **${discount}**% foi criado com sucesso!`,
        ephemeral: true,
      });
    } catch (error) {
      console.log(error);
    }
  },
} as Command;
