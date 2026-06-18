import { Button } from "../../interfaces";
import productsHandler from "../../handlers/productsHandler";

export default {
  data: {
    id: "cancelProductBtn",
  },
  run: async (_client, interaction, args) => {
    try {
      const productService = new productsHandler();

      await productService.deleteProductByName(args[0]);

      await interaction.update({
        content: `<:Icones_Gostei:1124068077823336578> ${interaction.user} Product create event has been cancelled!`,
        embeds: [],
        components: [],
        ephemeral: true,
      });
    } catch (error) {
      console.log(error);
    }
  },
} as Button;
