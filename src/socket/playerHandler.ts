import type { WebSocket } from "ws";

import { type Player, type PlayerState, urlToKey } from "../shared/player";

type SocketData = {
    scriptVersion: number;
    player: PlayerState;
    source: string;
};

export default class PlayerHandler {
    private globalId = 1;
    private currentActive: number | null = null;
    private active = new Map<number, Player>();

    handle(socket: WebSocket) {
        const id = this.globalId++;

        socket.on("message", (raw) => {
            try {
                const data = JSON.parse(raw.toString()) as SocketData;

                console.log(urlToKey(data.player.meta.url ?? ""));
                this.active.set(id, {
                    source: data.source,
                    state: data.player,
                    lastUpdate: Date.now(),
                });

                if (data.player.video.playing) {
                    if (this.currentActive === null) {
                        this.currentActive = id;
                    }
                } else if (this.currentActive === id) {
                    this.currentActive = null;
                }
            } catch (e) {
                socket.send(`invalid: ${e}`);
                console.error(e);
                socket.close();
            }
        });

        socket.on("close", () => {
            this.active.delete(id);

            if (this.currentActive === id) {
                this.currentActive = null;
            }
        });
    }

    getActivePlayers() {
        return this.active;
    }

    getCurrentPlayer() {
        return this.currentActive !== null
            ? this.active.get(this.currentActive)
            : undefined;
    }
}
