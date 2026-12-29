// ==UserScript==
// @name         WindyMusicRPC YouTube Hook
// @author       guhw
// @namespace    http://guhw.dev/
// @version      1.0
// @description  https://github.com/gustwindy/WindyMusicRPC
// @match        https://www.youtube.com/*
// @run-at       document-end
// ==/UserScript==

(() => {
    var socket;
    var connected = false;

    function connect() {
        socket = new WebSocket("ws://localhost:51309");

        socket.onopen = () => {
            connected = true;
            socket.send(JSON.stringify({
                "purpose": "player"
            }));
        };

        socket.onmessage = (_message) => {
            //const d = JSON.parse(message.data);
        };

        socket.onclose = (_) => {
            connected = false;

            setTimeout(() => {
                connect();
            }, 1000);
        };

        socket.onerror = (err) => {
            socket.close();
            console.error("[WindyMusicRPC]", err);
        };
    }

    setInterval(() => {
        if (!connected) return;

        const author = [
            document.querySelector("#channel-name yt-formatted-string",)?.textContent,
            document.querySelector("#attributed-channel-name")?.textContent
        ]

        const video = document.querySelector("video");
        const data = {
            video: {
                position: video.currentTime,
                length: video.duration,
                playing: !video.paused,

                // this has to be one of the dumbest pieces of querySelector i have ever written
                chapter: document.querySelector(
                    "button:not(.ytp-chapter-container-disabled) .ytp-chapter-title-content",
                )?.textContent,
            },
            meta: {
                url: document.URL,
                title: document.querySelector("#title yt-formatted-string")
                    ?.textContent,
                author: author[0].length > 0 ? author[0] : author[1],
            },
        };


        socket.send(JSON.stringify({
            source: "YouTube",
            scriptVersion: 1,
            player: data
        }));
    }, 10 * 1000);

    connect();
})();
