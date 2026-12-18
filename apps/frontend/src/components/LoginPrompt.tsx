import { SignInButton } from "@clerk/react";

export function LoginPrompt({ entry }: { entry: string }) {
    return (
        <section className="employee-form-section">
            <SignInButton mode="modal"><button>Log in</button></SignInButton>
            {" "}to add {entry}.
        </section>
    );
}
