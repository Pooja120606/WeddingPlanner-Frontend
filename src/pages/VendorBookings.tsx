import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";
import { formatINR } from "@/lib/format";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

/* Booking Type */

type Booking = {
    id: number;
    eventDate: string;
    eventLocation: string;
    status: string;
    vendor: {
        businessName: string;
        price: number;
    };
};

const VendorBookings = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const { data: bookings = [], isLoading } = useQuery<Booking[]>({
        queryKey: ["vendor-bookings"],
        queryFn: async () => {
            const token = localStorage.getItem("token");

            const response = await fetch(
                "http://localhost:8081/api/bookings/vendor",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (!response.ok) {
                throw new Error("Failed to fetch vendor bookings");
            }

            return response.json();
        },
        enabled: !!user,
    });

    if (!user) {
        navigate("/auth");
        return null;
    }

    const confirmBooking = async (id: number) => {
        const token = localStorage.getItem("token");

        await fetch(`http://localhost:8081/api/bookings/confirm/${id}`, {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        window.location.reload();
    };

    const cancelBooking = async (id: number) => {
        const token = localStorage.getItem("token");

        await fetch(`http://localhost:8081/api/bookings/cancel/${id}`, {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        window.location.reload();
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-1 container py-10">

                {/* PAGE TITLE */}

                <h1 className="text-3xl font-serif font-bold mb-6">
                    Vendor Dashboard
                </h1>

                {/* STATS */}

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">

                    <div className="bg-white border rounded-xl p-5 text-center shadow">
                        <p className="text-sm text-gray-500">Total Bookings</p>
                        <p className="text-2xl font-bold">{bookings.length}</p>
                    </div>

                    <div className="bg-white border rounded-xl p-5 text-center shadow">
                        <p className="text-sm text-gray-500">Confirmed</p>
                        <p className="text-2xl font-bold text-green-600">
                            {bookings.filter(b => b.status === "CONFIRMED").length}
                        </p>
                    </div>

                    <div className="bg-white border rounded-xl p-5 text-center shadow">
                        <p className="text-sm text-gray-500">Pending</p>
                        <p className="text-2xl font-bold text-yellow-600">
                            {bookings.filter(b => b.status === "REQUESTED").length}
                        </p>
                    </div>

                    <div className="bg-white border rounded-xl p-5 text-center shadow">
                        <p className="text-sm text-gray-500">Revenue</p>
                        <p className="text-2xl font-bold text-pink-600">
                            ₹{bookings.reduce((sum, b) => sum + (b.vendor?.price || 0), 0).toLocaleString()}
                        </p>
                    </div>

                </div>

                {/* WELCOME CARD */}

                <div className="bg-white border rounded-xl p-6 mb-6 shadow-sm">
                    <h2 className="text-xl font-semibold">
                        Welcome, {user?.email}
                    </h2>
                    <p className="text-muted-foreground mt-1">
                        Manage your wedding bookings and service requests here.
                    </p>
                </div>

                {/* LOADING STATE */}

                {isLoading ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {Array.from({ length: 3 }).map((_, i) => (
                            <div key={i} className="animate-pulse border rounded-xl p-6 space-y-4">
                                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                                <div className="h-8 bg-gray-200 rounded"></div>
                            </div>
                        ))}
                    </div>
                ) : bookings.length > 0 ? (

                    <div className="space-y-4">

                        {bookings.map((b) => (

                            <motion.div
                                key={b.id}
                                whileHover={{ scale: 1.02 }}
                                transition={{ duration: 0.2 }}
                            >

                                <Card className="border rounded-xl shadow-md hover:shadow-xl transition-all duration-300 bg-white">

                                    <CardContent className="p-5 space-y-3">

                                        <h3 className="font-semibold text-lg">
                                            {b.vendor?.businessName}
                                        </h3>

                                        <p className="text-sm text-gray-600">
                                            Event Date: {b.eventDate}
                                        </p>

                                        <p className="text-sm text-gray-600">
                                            Location: {b.eventLocation}
                                        </p>

                                        <p className="font-bold text-lg text-pink-600">
                                            {formatINR(b.vendor?.price)}
                                        </p>

                                        <div className="flex items-center gap-3">

                                            <Badge
                                                className={
                                                    b.status === "CONFIRMED"
                                                        ? "bg-green-100 text-green-700"
                                                        : b.status === "REQUESTED"
                                                            ? "bg-yellow-100 text-yellow-700"
                                                            : "bg-red-100 text-red-700"
                                                }
                                            >
                                                {b.status}
                                            </Badge>

                                            {b.status === "REQUESTED" && (
                                                <>
                                                    <button
                                                        onClick={() => confirmBooking(b.id)}
                                                        className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm transition"
                                                    >
                                                        Confirm
                                                    </button>

                                                    <button
                                                        onClick={() => cancelBooking(b.id)}
                                                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm transition"
                                                    >
                                                        Cancel
                                                    </button>
                                                </>
                                            )}

                                        </div>

                                    </CardContent>

                                </Card>

                            </motion.div>

                        ))}

                    </div>

                ) : (
                    <p>No bookings found.</p>
                )}

            </main>

            <Footer />
        </div>
    );
};

export default VendorBookings;