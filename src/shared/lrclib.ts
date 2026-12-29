import { Client } from "lrclib-api";

const userAgent = "WindyRPC from guhw.dev";

export default class LyricFinder {
    client: Client

    constructor() {
        this.client = new Client({
            clientName: userAgent
        });
    }

    search(title: string, author: string) {

    }
}
