import type { Request, Response } from "express";
import { roleService } from "../services/roleService.js";

export const roleController = {
    async getRoles(request: Request, response: Response) {
        try {
            if (request.query.page === undefined) {
                response.json(await roleService.getRoles());
                return;
            }

            const page = Number(request.query.page);
            if (!Number.isSafeInteger(page) || page < 1 || page > 1000000) {
                response.status(400).json({ message: "Enter a valid page number." });
                return;
            }
            response.json(await roleService.getRolePage(page));
        } catch {
            response.status(500).json({ message: "Unable to load roles." });
        }
    },

    async createRole(request: Request, response: Response) {
        try {
            const { firstName, lastName, role } = request.body ?? {};
            const result = await roleService.createRole(firstName, lastName, role);
            response.status(result.success ? 201 : 400).json(result);
        } catch {
            response.status(500).json({ message: "Unable to save role." });
        }
    },
};
