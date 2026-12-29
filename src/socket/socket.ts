import { ipcMain } from "electron/main";
import { WebSocketServer } from "ws";

import { ipc } from "../shared/ipc";
import type { Player, PlayerState } from "../shared/player";
import PlayerHandler from "./playerHandler";


export default function runSocket() {
    const server = new WebSocketServer({ port: 51309 });

    const player = new PlayerHandler();

    server.on("connection", (socket) => {
        socket.once("message", (raw) => {
            try {
                const data = JSON.parse(raw.toString());

                switch (data.purpose) {
                    case "player":
                        player.handle(socket);
                        break;

                    default:
                        socket.send("erm")
                        socket.close();
                }
            } catch {
                socket.send("you may want to send a purpose first")
                socket.close();
            }
        });
    });

    ipcMain.handle(ipc.getActivePlayers, () => {
        return player.getActivePlayers();
    });

    ipcMain.handle(ipc.getCurrentPlayer, () => {
        return player.getCurrentPlayer();
    });

    return server;
}
