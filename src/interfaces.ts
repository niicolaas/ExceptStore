import { ApplicationCommandOptionData, PermissionsString } from "discord.js"

export interface Button {
    data: {
        id: string,
    },

    run(...args: any[]): any
}

export interface Menu {
    data: {
        id: string,
    },

    run(...args: any[]): any
}

export interface Modal {
    data: {
        id: string,
    },

    run(...args: any[]): any
}

export interface Command {
    data: {
        name: string,
        description: string,
        type?: number,
        cooldown?: number,
        options?: ApplicationCommandOptionData[]
    },
    permission?: PermissionsString[],

    run(...args: any[]): any
}