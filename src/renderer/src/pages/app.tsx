import WindowContainer from "@renderer/components/window";
import { useEffect, useState } from "react";
import { ipc } from "@shared/ipc";
import type { Player } from "@shared/player";

export default function App(): React.JSX.Element {
    const [player, setPlayer] = useState<Player | null>(null)

    useEffect(() => {
        setInterval(async () => {
            setPlayer(await window.electron.ipcRenderer.invoke(ipc.getCurrentPlayer))
        }, 1000)
    }, [])

    return (
        <WindowContainer>
            <span>
                {JSON.stringify(player)}
            </span>
        </WindowContainer>
    );
}
