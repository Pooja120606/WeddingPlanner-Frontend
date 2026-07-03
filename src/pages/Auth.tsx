import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

const Auth = () => {

    const [name, setName] = useState("");
    const [role, setRole] = useState("CLIENT");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const { toast } = useToast();
    const navigate = useNavigate();

    /* Decode JWT to get role */
    const getRoleFromToken = (token: string) => {
        try {
            const payload = JSON.parse(atob(token.split(".")[1]));
            return payload.role || "CLIENT";
        } catch {
            return "CLIENT";
        }
    };

    /* ================= LOGIN ================= */

    const handleLogin = async (e: React.FormEvent) => {

        e.preventDefault();
        setLoading(true);

        try {

            const response = await fetch(
                "http://localhost:8081/api/users/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ email, password }),
                }
            );

            if (!response.ok) {
                throw new Error("Invalid credentials");
            }

            const token = await response.text();

            /* Save token */
            localStorage.setItem("token", token);

            /* Get role from JWT */
            const role = getRoleFromToken(token);

            toast({
                title: "Login Successful",
                description: "Welcome back!",
            });

            /* Redirect based on role */

            if (role === "ADMIN") {
                navigate("/admin/dashboard");
            } else if (role === "VENDOR") {
                navigate("/vendor-dashboard");
            } else {
                navigate("/");
            }

            window.location.reload();

        } catch (error: unknown) {

            let message = "Something went wrong";

            if (error instanceof Error) {
                message = error.message;
            }

            toast({
                title: "Login failed",
                description: message,
                variant: "destructive",
            });

        }

        setLoading(false);
    };

    /* ================= SIGNUP ================= */

    const handleSignup = async (e: React.FormEvent) => {

        e.preventDefault();
        setLoading(true);

        try {

            const response = await fetch(
                "http://localhost:8081/api/users/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        password,
                        role,
                    }),
                }
            );

            if (!response.ok) {
                throw new Error("Registration failed");
            }

            toast({
                title: "Registration Successful",
                description: "You can now login.",
            });

            setName("");
            setEmail("");
            setPassword("");

        } catch (error: unknown) {

            let message = "Something went wrong";

            if (error instanceof Error) {
                message = error.message;
            }

            toast({
                title: "Signup failed",
                description: message,
                variant: "destructive",
            });

        }

        setLoading(false);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4">

            <Card className="w-full max-w-md border-accent/30">

                <CardHeader className="text-center">

                    <CardTitle className="text-3xl font-serif text-primary">
                        Wedding Planner
                    </CardTitle>

                    <CardDescription>
                        Plan your dream wedding with ease
                    </CardDescription>

                </CardHeader>

                <CardContent>

                    <Tabs defaultValue="login">

                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="login">Login</TabsTrigger>
                            <TabsTrigger value="signup">Sign Up</TabsTrigger>
                        </TabsList>

                        {/* LOGIN */}

                        <TabsContent value="login">

                            <form onSubmit={handleLogin} className="space-y-4 mt-4">

                                <div className="space-y-2">
                                    <Label>Email</Label>
                                    <Input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label>Password</Label>

                                    <div className="relative">

                                        <Input
                                            type={showPassword ? "text" : "password"}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                            className="pr-10"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>

                                    </div>
                                </div>

                                <Button type="submit" className="w-full" disabled={loading}>
                                    {loading ? "Signing in..." : "Sign In"}
                                </Button>

                            </form>

                        </TabsContent>

                        {/* SIGNUP */}

                        <TabsContent value="signup">

                            <form onSubmit={handleSignup} className="space-y-4 mt-4">

                                <div className="space-y-2">
                                    <Label>Name</Label>
                                    <Input
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label>Email</Label>
                                    <Input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label>Password</Label>

                                    <div className="relative">

                                        <Input
                                            type={showPassword ? "text" : "password"}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                            className="pr-10"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>

                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label>Role</Label>
                                    <select
                                        className="w-full border rounded-md p-2"
                                        value={role}
                                        onChange={(e) => setRole(e.target.value)}
                                    >
                                        <option value="CLIENT">Client</option>
                                        <option value="VENDOR">Vendor</option>
                                    </select>
                                </div>

                                <Button type="submit" className="w-full" disabled={loading}>
                                    {loading ? "Creating account..." : "Create Account"}
                                </Button>

                            </form>

                        </TabsContent>

                    </Tabs>

                </CardContent>

            </Card>

        </div>
    );
};

export default Auth;