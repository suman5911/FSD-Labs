import type { Role } from "../models/role";
import type { AddRoleResult } from "../services/roleService";

const apiUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

export const roleRepo = {
    async getRoles(page: number): Promise<{ roles: Role[]; totalPages: number }> {
        const response = await fetch(`${apiUrl}/api/roles?page=${page}`);
        if (!response.ok) {
            throw new Error("Unable to load organization.");
        }
        return response.json();
    },

    async createRole(person: Role, token: string): Promise<AddRoleResult> {
        const response = await fetch(`${apiUrl}/api/roles`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + token,
            },
            body: JSON.stringify(person),
        });
        if (response.status !== 201 && response.status !== 400) {
            throw new Error("Unable to save role.");
        }
        return response.json() as Promise<AddRoleResult>;
    },
};
