import type React from "react";

export default function WindowContainer({ children }: { children: React.JSX.Element | React.JSX.Element[] }) {
    return (
        <>
            <div id="window-bar">
                <span className="status"></span>
                <span>WindyRPC</span>
                <span className="close">X</span>
            </div>
            <div id="content">
                {children}
            </div>
        </>
    );
}
