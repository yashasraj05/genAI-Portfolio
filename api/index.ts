import type { IncomingMessage, ServerResponse } from "http";
import { app, setupApp } from "../server/index";

let readyPromise: Promise<void> | null = null;

export default async function handler(req: IncomingMessage, res: ServerResponse) {
    if (!readyPromise) {
        readyPromise = setupApp();
    }
    await readyPromise;
    app(req, res);
}
