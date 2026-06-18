import { ModalSubmitInteraction } from "discord.js";
import Client from "../classes/client";

export default async (client: Client, interaction: ModalSubmitInteraction) => {
    if(!interaction.isModalSubmit()) return;

    var modal = client.modals.get(interaction.customId);

    try {
        if(!modal) return;
        
        await modal.run(client, interaction);
    } catch(e) {
        if(interaction.replied) interaction.followUp("Some error occured while running this command!");
        else interaction.reply("Some error occured while running this command!");
    }
}