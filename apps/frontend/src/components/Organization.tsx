import { Show } from "@clerk/react";
import { LoginPrompt } from "./LoginPrompt";
import { useEffect, useState } from "react";
import { roleService } from "../services/roleService";
import type { Role } from "../models/role";
import { RoleForm } from "./RoleForm";

export function Organization() {
    const [organization, setOrganization] = useState<Role[]>([]);
    const [error, setError] = useState("");

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);

    function loadPage(pageNumber: number) {
        return roleService.getRoles(pageNumber)
            .then((result) => {
                setError("");
                setOrganization(result.roles);
                setTotalPages(result.totalPages);
                setPage(pageNumber);
            })
            .catch(() => setError("Could not load roles from the back-end."))
            .finally(() => setLoading(false));
    }

    function changePage(pageNumber: number) {
        setLoading(true);
        return loadPage(pageNumber);
    }

    useEffect(() => {
        void loadPage(1);
    }, []);

    return (
        <>
            {error && <p className="validation-error">{error}</p>}
            <main className="organization">
                <h2>Organization</h2>
                <div className="organization-list">
                    {organization.map((person) => (
                        <div className="organization-person"
                            key={`${person.firstName}-${person.lastName}-${person.role}`}>
                            <span>{person.firstName} {person.lastName}</span>
                            <span>{person.role}</span>
                        </div>
                    ))}
                </div>
                <div className="page-controls">
                    <button disabled={loading || page === 1} onClick={() => changePage(page - 1)}>
                        Previous
                    </button>
                    <span aria-live="polite">{loading ? "Loading..." : `Page ${page} of ${totalPages}`}</span>
                    <button disabled={loading || page === totalPages} onClick={() => changePage(page + 1)}>
                        Next
                    </button>
                </div>
            </main>
            <Show when="signed-in" fallback={<LoginPrompt entry="an organization role" />}>
                <RoleForm onRoleAdded={() => changePage(1)} />
            </Show>
        </>
    );
}
