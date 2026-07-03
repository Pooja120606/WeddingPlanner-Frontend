import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { formatINR } from "@/lib/format";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Users, Calendar, IndianRupee, Package, Store, Image } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const AdminDashboard = () => {

    const { data: stats } = useQuery({
        queryKey: ["admin-stats"],
        queryFn: async () => {

            const [bookings, profiles, vendors, packages] = await Promise.all([
                supabase.from("bookings").select("id, total_price, status"),
                supabase.from("profiles").select("id"),
                supabase.from("vendors").select("id"),
                supabase.from("packages").select("id"),
            ]);

            const allBookings = bookings.data ?? [];

            const revenue = allBookings.reduce(
                (sum, b) => sum + (b.total_price || 0),
                0
            );

            const pending = allBookings.filter(
                (b) => b.status === "pending"
            ).length;

            return {
                totalBookings: allBookings.length,
                revenue,
                totalUsers: profiles.data?.length ?? 0,
                pendingApprovals: pending,
                totalVendors: vendors.data?.length ?? 0,
                totalPackages: packages.data?.length ?? 0,
            };

        },
    });

    const cards = [
        { label: "Total Bookings", value: stats?.totalBookings ?? 0, icon: Calendar, to: "/admin/bookings" },
        { label: "Revenue", value: formatINR(stats?.revenue ?? 0), icon: IndianRupee, to: "/admin/bookings" },
        { label: "Active Users", value: stats?.totalUsers ?? 0, icon: Users, to: "/admin/users" },
        { label: "Pending Approvals", value: stats?.pendingApprovals ?? 0, icon: Calendar, to: "/admin/bookings" },
        { label: "Vendors", value: stats?.totalVendors ?? 0, icon: Store, to: "/admin/vendors" },
        { label: "Packages", value: stats?.totalPackages ?? 0, icon: Package, to: "/admin/packages" },
    ];

    return (
        <div className="min-h-screen flex flex-col">

            <Navbar />

            <main className="flex-1 container py-8">

                <h1 className="text-3xl font-serif font-bold mb-6">
                    Admin Dashboard
                </h1>

                {/* STATS CARDS */}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {cards.map((c) => (
                        <Link key={c.label} to={c.to}>

                            <motion.div
                                whileHover={{ scale: 1.04 }}
                                transition={{ duration: 0.2 }}
                            >

                                <Card className="shadow-md hover:shadow-xl transition-all border-accent/20 cursor-pointer bg-white">

                                    <CardHeader className="flex flex-row items-center justify-between pb-2">

                                        <CardTitle className="text-sm font-medium text-muted-foreground">
                                            {c.label}
                                        </CardTitle>

                                        <c.icon className="h-5 w-5 text-accent" />

                                    </CardHeader>

                                    <CardContent>

                                        <p className="text-2xl font-bold">
                                            {c.value}
                                        </p>

                                    </CardContent>

                                </Card>

                            </motion.div>

                        </Link>
                    ))}

                </div>

                {/* QUICK ADMIN ACTIONS */}

                <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">

                    <Link to="/admin/users">

                        <motion.div whileHover={{ scale: 1.05 }}>
                            <Card className="p-4 text-center shadow hover:shadow-lg transition border-accent/20">

                                <Users className="h-6 w-6 mx-auto mb-2 text-primary" />

                                <span className="font-medium text-sm">
                                    Manage Users
                                </span>

                            </Card>
                        </motion.div>

                    </Link>

                    <Link to="/admin/vendors">

                        <motion.div whileHover={{ scale: 1.05 }}>
                            <Card className="p-4 text-center shadow hover:shadow-lg transition border-accent/20">

                                <Store className="h-6 w-6 mx-auto mb-2 text-primary" />

                                <span className="font-medium text-sm">
                                    Manage Vendors
                                </span>

                            </Card>
                        </motion.div>

                    </Link>

                    <Link to="/admin/packages">

                        <motion.div whileHover={{ scale: 1.05 }}>
                            <Card className="p-4 text-center shadow hover:shadow-lg transition border-accent/20">

                                <Package className="h-6 w-6 mx-auto mb-2 text-primary" />

                                <span className="font-medium text-sm">
                                    Manage Packages
                                </span>

                            </Card>
                        </motion.div>

                    </Link>

                    <Link to="/admin/gallery">

                        <motion.div whileHover={{ scale: 1.05 }}>
                            <Card className="p-4 text-center shadow hover:shadow-lg transition border-accent/20">

                                <Image className="h-6 w-6 mx-auto mb-2 text-primary" />

                                <span className="font-medium text-sm">
                                    Manage Gallery
                                </span>

                            </Card>
                        </motion.div>

                    </Link>

                </div>

            </main>

            <Footer />

        </div>
    );
};

export default AdminDashboard;