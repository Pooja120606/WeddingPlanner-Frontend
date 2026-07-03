import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, LogOut, User } from "lucide-react";
import { useState } from "react";

const navLinks = [
    { to: "/", label: "Home" },
    { to: "/browse", label: "Browse" },
    { to: "/packages", label: "Packages" },
    { to: "/gallery", label: "Gallery" },
];

export default function Navbar() {
    const { user, isAdmin, signOut } = useAuth();
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);

    const handleSignOut = async () => {
        await signOut();
        navigate("/");
    };

    const NavItems = ({ mobile = false }: { mobile?: boolean }) => (
        <>
            {/* ADMIN MENU */}
            {isAdmin ? (
                <>
                    <Link
                        to="/admin/dashboard"
                        className="text-foreground/70 hover:text-primary font-medium text-sm"
                        onClick={() => mobile && setOpen(false)}
                    >
                        Dashboard
                    </Link>

                    <Link
                        to="/admin/vendors"
                        className="text-foreground/70 hover:text-primary font-medium text-sm"
                        onClick={() => mobile && setOpen(false)}
                    >
                        Vendors
                    </Link>

                    <Link
                        to="/admin/bookings"
                        className="text-foreground/70 hover:text-primary font-medium text-sm"
                        onClick={() => mobile && setOpen(false)}
                    >
                        Bookings
                    </Link>

                    <Link
                        to="/admin/reports"
                        className="text-foreground/70 hover:text-primary font-medium text-sm"
                        onClick={() => mobile && setOpen(false)}
                    >
                        Reports
                    </Link>
                </>
            ) : user?.role === "VENDOR" ? (

                /* VENDOR MENU */

                <>
                    <Link
                        to="/vendor-dashboard"
                        className="text-foreground/70 hover:text-primary font-medium text-sm"
                        onClick={() => mobile && setOpen(false)}
                    >
                        Dashboard
                    </Link>

                    <Link
                        to="/vendor-dashboard"
                        className="text-foreground/70 hover:text-primary font-medium text-sm"
                        onClick={() => mobile && setOpen(false)}
                    >
                        My Bookings
                    </Link>

                    <Link
                        to="/settings"
                        className="text-foreground/70 hover:text-primary font-medium text-sm"
                        onClick={() => mobile && setOpen(false)}
                    >
                        Profile
                    </Link>
                </>
            ) : (

                /* CLIENT MENU */

                <>
                    {navLinks.map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            className="text-foreground/70 hover:text-primary font-medium text-sm"
                            onClick={() => mobile && setOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}

                    {user && (
                        <Link
                            to="/settings"
                            className="text-foreground/70 hover:text-primary font-medium text-sm flex items-center gap-1"
                            onClick={() => mobile && setOpen(false)}
                        >
                            <User className="h-4 w-4" /> Account
                        </Link>
                    )}
                </>
            )}
        </>
    );

    return (
        <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
            <div className="container flex h-16 items-center justify-between">

                {/* Logo */}
                <Link
                    to="/"
                    className="font-serif text-2xl font-bold text-primary flex items-center gap-2"
                >
                    <span className="text-accent">🕊️</span> Wedding Planner
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    <NavItems />

                    {user ? (
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handleSignOut}
                            className="rounded-full"
                        >
                            <LogOut className="h-4 w-4 mr-1" /> Logout
                        </Button>
                    ) : (
                        <Button
                            size="sm"
                            onClick={() => navigate("/auth")}
                            className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 px-6"
                        >
                            Sign In
                        </Button>
                    )}
                </nav>

                {/* Mobile Navigation */}
                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetTrigger asChild className="md:hidden">
                        <Button variant="ghost" size="icon">
                            <Menu className="h-5 w-5" />
                        </Button>
                    </SheetTrigger>

                    <SheetContent side="right" className="w-72">
                        <div className="font-serif text-xl font-bold text-primary mt-2 mb-8">
                            🕊️ Wedding Planner
                        </div>

                        <nav className="flex flex-col gap-5">
                            <NavItems mobile />

                            {user ? (
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => {
                                        handleSignOut();
                                        setOpen(false);
                                    }}
                                    className="rounded-full mt-4"
                                >
                                    <LogOut className="h-4 w-4 mr-1" /> Logout
                                </Button>
                            ) : (
                                <Button
                                    size="sm"
                                    onClick={() => {
                                        navigate("/auth");
                                        setOpen(false);
                                    }}
                                    className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 mt-4"
                                >
                                    Sign In
                                </Button>
                            )}
                        </nav>
                    </SheetContent>
                </Sheet>
            </div>
        </header>
    );
}