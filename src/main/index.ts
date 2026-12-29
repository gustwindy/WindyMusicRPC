import { join } from "node:path";
import { electronApp, is, optimizer } from "@electron-toolkit/utils";
import { app, BrowserWindow, shell } from "electron";

import icon from "../../resources/icon.png?asset";
import runSocket from "../socket/socket";

function createWindow(): void {
    const mainWindow = new BrowserWindow({
        width: 324,
        height: 474,
        resizable: false,
        show: false,
        titleBarStyle: "hidden",
        autoHideMenuBar: true,
        webPreferences: {
            preload: join(__dirname, "../preload/preload.js"),
            sandbox: false,
        },
        alwaysOnTop: true,
        ...(process.platform === "linux" ? { icon } : {}),
    });

    mainWindow.setAlwaysOnTop(true, "floating")

    mainWindow.on("ready-to-show", () => {
        mainWindow.show();
    });

    mainWindow.webContents.setWindowOpenHandler((details) => {
        shell.openExternal(details.url);
        return { action: "deny" };
    });

    if (is.dev && process.env.ELECTRON_RENDERER_URL) {
        mainWindow.loadURL(process.env.ELECTRON_RENDERER_URL);
    } else {
        mainWindow.loadFile(join(__dirname, "../renderer/index.html"));
    }
}

app.whenReady().then(() => {
    electronApp.setAppUserModelId("dev.guhw");

    app.on("browser-window-created", (_, window) => {
        optimizer.watchWindowShortcuts(window);
    });

    createWindow();
    const socket = runSocket();

    app.on("activate", () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });

    app.on("quit", () => {
        socket.close()
    })
});

app.on("window-all-closed", () => {
    if (process.platform !== "darwin") {
        app.quit();
    }
});
