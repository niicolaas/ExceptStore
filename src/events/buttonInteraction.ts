import { ButtonInteraction } from "discord.js";
import Client from "../classes/client";

export default async (client: Client, interaction: ButtonInteraction) => {
    if(!interaction.isButton()) return;

    var button = client.buttons.get(interaction.customId);

    try {
        if(interaction.customId.toString().includes("-")) {
            var val: string[] = interaction.customId.toString().split('-');
            button = client.buttons.get(val[0])

            var args = [val[1], val[2], val[3], val[4], val[5], val[6]]

            if(!button) return;

            await button.run(client, interaction, args);
        } else {
            if(!button) return;

            await button.run(client, interaction);
        }
    } catch(e) {
        if(interaction.replied) interaction.followUp("Some error occured while running this command!");
        else interaction.reply("Some error occured while running this command!");
    }
}