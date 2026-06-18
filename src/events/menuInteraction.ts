import { AnySelectMenuInteraction } from "discord.js";
import Client from "../classes/client";

export default async (client: Client, interaction: AnySelectMenuInteraction) => {
    if(!interaction.isAnySelectMenu()) return;

    var menu = client.menus.get(interaction.customId);

    try {
        if(interaction.customId.toString().includes("-")) {
            var val: string[] = interaction.customId.toString().split('-');
            menu = client.menus.get(val[0])

            var args = [val[1], val[2], val[3], val[4], val[5], val[6]]

            if(!menu) return;

            await menu.run(client, interaction, args);
        } else {
            if(!menu) return;

            await menu.run(client, interaction);
        }
    } catch(e) {
        if(interaction.replied) interaction.followUp("Some error occured while running this command!");
        else interaction.reply("Some error occured while running this command!");
    }
}