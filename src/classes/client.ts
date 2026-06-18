import Discord, { Collection, ClientOptions } from "discord.js";
import { Button, Command, Menu, Modal } from "../interfaces";

export default class Client extends Discord.Client {
    commands: Collection<String, Command> = new Collection();
    buttons: Collection<String, Button> = new Collection();
    menus: Collection<String, Menu> = new Collection();
    modals: Collection<String, Modal> = new Collection();
    cooldown: Collection<String, number> = new Collection();

    constructor(options: ClientOptions) {
        super(options);
    }
    
}