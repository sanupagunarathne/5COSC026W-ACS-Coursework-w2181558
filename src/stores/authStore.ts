import { create } from "zustand";

interface AuthState {
    email: string;
    token: string | null;
    login: (email: string, password: string) => boolean;
}

export const useAuthStore = create<AuthState>((set) => ({
    email: "",
    token: null,

    login: (email, password) => {
        if (
            email === "demo@focus.example" &&
            password === "demo123"
        ) {
            const token = "focus-token-" + Date.now();

            set({
                email: email,
                token: token
            });

            return true;
        }

        return false;
    }
}));