import { Show, SignInButton, SignOutButton } from "@clerk/react";
import { NavLink } from "react-router-dom";

export function Nav() {
    return (
        <nav className="site-nav">
            <NavLink to="/employees">
                Employees
            </NavLink>

            <NavLink to="/organization">
                Organization
            </NavLink>

            <Show when="signed-out">
                <SignInButton mode="modal"><button>Log in</button></SignInButton>
            </Show>
            <Show when="signed-in">
                <SignOutButton><button>Log out</button></SignOutButton>
            </Show>
        </nav>
    );
}