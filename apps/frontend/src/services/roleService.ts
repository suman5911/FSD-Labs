import { roleRepo } from "../repositories/roleRepo";

export interface AddRoleResult {
    success: boolean;
    firstNameError: string;
    lastNameError: string;
    roleError: string;
}

export const roleService = {
    async getRoles(page: number) {
        return roleRepo.getRoles(page);
    },

    async createRole(firstName: string, lastName: string, role: string, token: string): Promise<AddRoleResult> {
        const cleanFirstName = firstName.trim();
        const cleanLastName = lastName.trim();
        const cleanRole = role.trim();
        const firstNameError = cleanFirstName.length < 3
            ? "First name must have at least 3 characters."
            : "";
        const lastNameError = cleanLastName ? "" : "Last name is required.";
        const roleError = cleanRole ? "" : "Role is required.";

        // The back-end checks for duplicate roles across all pages.
        if (firstNameError || lastNameError || roleError) {
            return { success: false, firstNameError, lastNameError, roleError };
        }
        return roleRepo.createRole({ firstName: cleanFirstName, lastName: cleanLastName, role: cleanRole }, token);
    },
};
