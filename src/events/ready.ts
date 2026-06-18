import Client from "../classes/client";
import dbConnect from "./dbConnect";
import { config } from "dotenv";

config();

export default async (client: Client) => {
    console.log(`${client.user?.username} is online`);

    await dbConnect();

    await client.application?.commands.set(
        client.commands.map(v => v.data),
        `${process.env.GUILD_ID}`
    );

}