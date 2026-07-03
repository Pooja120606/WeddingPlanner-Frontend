import { createContext, useContext, useEffect, useState, ReactNode } from "react";

interface User {
    email: string;
    role: string;
}
interface AuthContextType {
    user: User | null;
    isAdmin: boolean;
    loading: boolean;
    signOut: () => void;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    isAdmin: false,
    loading: true,
    signOut: () => { },
});

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }: { children: ReactNode }) {

    const [user, setUser] = useState<User | null>(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (token) {
            try {
                const payload = JSON.parse(atob(token.split(".")[1]));

                setUser({
                    email: payload.sub,
                    role: payload.role
                });

                setIsAdmin(payload.role === "ADMIN");
            } catch (error) {
                console.error("Invalid token");
                localStorage.removeItem("token");
            }
        }

        setLoading(false);
    }, []);

    const signOut = () => {
        localStorage.removeItem("token");
        window.location.href = "/auth";
    };

    return (
        <AuthContext.Provider value={{ user, isAdmin, loading, signOut }}>
            {children}
        </AuthContext.Provider>
    );
}