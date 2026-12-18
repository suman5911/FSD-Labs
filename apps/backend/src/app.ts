import { verifyToken } from "@clerk/backend";
import express from "express";
import cors from "cors";
import { employeeRoutes } from "./routes/employeeRoutes.js";
import { roleRoutes } from "./routes/roleRoutes.js";

export const app = express();
const frontendOrigin = process.env.FRONTEND_URL || "http://localhost:5173";

// Allow the React app and tools such as Postman (which send no Origin header).
app.use((request, response, next) => {
    const origin = request.get("origin");
    if (origin && origin !== frontendOrigin) {
        response.status(403).json({ message: "Origin not allowed." });
        return;
    }
    next();
});
app.use(cors({ origin: frontendOrigin }));
app.use(express.json());

// Visitors can read both lists. Check the Clerk session before saving an entry.
app.post(/^\/api\//, async (request, response, next) => {
    const authorization = request.get("Authorization");
    if (!authorization?.startsWith("Bearer ")) {
        response.status(401).json({ message: "Please log in first." });
        return;
    }

    const jwtKey = process.env.CLERK_JWT_KEY;
    if (!jwtKey) {
        response.status(500).json({ message: "Clerk is not configured." });
        return;
    }

    try {
        const session = await verifyToken(authorization.slice(7), {
            jwtKey: jwtKey.replace(/\\n/g, "\n"),
            authorizedParties: [frontendOrigin],
        });
        if (!session.sub || !session.sid || session.azp !== frontendOrigin) {
            response.status(401).json({ message: "Invalid session." });
            return;
        }
    } catch {
        response.status(401).json({ message: "Please log in again." });
        return;
    }
    next();
});

app.use("/api", employeeRoutes);
app.use("/api", roleRoutes);

// Vercel can use the same Express application when deployed later.
export default app;
