import {
  ActionRowBuilder,
  ModalBuilder,
  TextInputBuilder,
  TextInputStyle,
} from "discord.js";
import { Button } from "../../interfaces";

export default {
  data: {
    id: "suggestionBtn",
  },
  run: async (_client, interaction) => {
    const modal = new ModalBuilder()
      .setCustomId("suggestionModal")
      .setTitle("Send your suggestion");

    // Create the text input components
    const suggestionInput = new TextInputBuilder()
      .setCustomId("suggestionInput")
      // The label is the prompt the user sees for this input
      .setLabel("What your suggestion?")
      // Short means only a single line of text
      .setStyle(TextInputStyle.Paragraph);

    // An action row only holds one text input,
    // so you need one action row per text input.
    const firstActionRow =
      new ActionRowBuilder<TextInputBuilder>().addComponents(suggestionInput);

    // Add inputs to the modal
    modal.addComponents(firstActionRow);

    // Show the modal to the user
    await interaction.showModal(modal);
  },
} as Button;
