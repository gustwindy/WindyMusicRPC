import { hash } from "node:crypto";

export type PlayerState = {
    video: {
        position: number;
        length: number;
        playing: boolean;
        chapter?: string;
    };
    meta: {
        url?: string;
        title: string;
        author: string;
    };
};

export type Player = {
    source?: string;
    lastUpdate: number;
    state: PlayerState;
};

const domainRegex = /https?:\/\/(?:(\w+)\.)+(\w+)/u;
const supportedPlayers: Record<string, RegExp> = {
    "youtube": /.+?v=([\w\-_]+)/u,
};

export function urlToKey(url: string) {
    const fallback = `unknown/${hash("md5", url)}`;
    const res = domainRegex.exec(url);

    if (!res) return fallback;

    const service = supportedPlayers[res[1]];

    if (!service) return fallback;

    const value = service.exec(url)

    return value ? `${res[1]}/${value[1]}` : `${fallback}_${res[1]}`;
}
