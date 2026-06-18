import { Interaction } from "discord.js";
import Client from "../classes/client";
import buttonInteraction from "./buttonInteraction";
import commandInteraction from "./commandInteraction";
import menuInteraction from "./menuInteraction";
import modalInteraction from "./modalInteraction";

export default (client: Client, interaction: Interaction) => {
    if (interaction.isCommand()) {
        commandInteraction(client, interaction);
    } else if(interaction.isButton()) {
        buttonInteraction(client, interaction);
    } else if(interaction.isAnySelectMenu()) {
        menuInteraction(client, interaction);
    } else if(interaction.isModalSubmit()) {
        modalInteraction(client, interaction);
    }
}