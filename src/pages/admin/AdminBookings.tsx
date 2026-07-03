import { useQuery, useQueryClient } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer
} from "recharts";

type Booking = {
    id: number;
    eventDate: string;
    eventLocation: string;
    status: string;
    vendor?: {
        businessName: string;
        price: number;
    };
};

const AdminBookings = () => {

    const queryClient = useQueryClient();
    const token = localStorage.getItem("token");

    const { data: bookings = [], isLoading } = useQuery<Booking[]>({
        queryKey: ["admin-bookings"],
        queryFn: async () => {

            const res = await fetch(
                "http://localhost:8081/api/bookings/admin",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (!res.ok) throw new Error("Failed to fetch bookings");

            return res.json();
        },
    });

    // ✅ FIXED FUNCTION
    const updateStatus = async (id: number, status: string) => {

        if (status === "CONFIRMED") {

            const confirmAction = window.confirm(
                "Are you sure you want to confirm this booking?"
            );

            if (!confirmAction) return;
        }

        if (status === "CANCELLED") {

            const cancelAction = window.confirm(
                "Are you sure you want to cancel this booking?"
            );

            if (!cancelAction) return;
        }

        const url =
            status === "CONFIRMED"
                ? `http://localhost:8081/api/bookings/confirm/${id}`
                : `http://localhost:8081/api/bookings/cancel/${id}`;

        const response = await fetch(url, {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            alert("Status update failed");
            return;
        }

        queryClient.invalidateQueries({ queryKey: ["admin-bookings"] });
    };

    const deleteBooking = async (id: number) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this booking?"
        );

        if (!confirmDelete) return;

        const response = await fetch(
            `http://localhost:8081/api/bookings/${id}`,
            {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        if (!response.ok) {
            alert("Delete failed");
            return;
        }

        queryClient.invalidateQueries({ queryKey: ["admin-bookings"] });
    };

    const total = bookings.length;
    const pending = bookings.filter(b => b.status === "REQUESTED").length;
    const confirmed = bookings.filter(b => b.status === "CONFIRMED").length;
    const revenueData = bookings.map((b) => ({
        name: b.vendor?.businessName,
        revenue: b.status === "CONFIRMED" ? b.vendor?.price || 0 : 0
    }));

    return (
        <div className="min-h-screen flex flex-col">

            <Navbar />

            <main className="flex-1 container py-8">

                <h1 className="text-3xl font-serif font-bold mb-6">
                    Admin Panel
                </h1>

                {/* Overview Cards */}

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">

                    <div className="p-6 bg-pink-100 rounded-xl text-center">
                        <p className="text-2xl font-bold">{total}</p>
                        <p>Total Bookings</p>
                    </div>

                    <div className="p-6 bg-yellow-100 rounded-xl text-center">
                        <p className="text-2xl font-bold">{pending}</p>
                        <p>Pending</p>
                    </div>

                    <div className="p-6 bg-green-100 rounded-xl text-center">
                        <p className="text-2xl font-bold">{confirmed}</p>
                        <p>Confirmed</p>
                    </div>

                    <div className="p-6 bg-blue-100 rounded-xl text-center">
                        <p className="text-2xl font-bold">32</p>
                        <p>Vendors</p>
                    </div>

                </div>

                <h2 className="text-xl font-semibold mb-4">
                    Bookings
                </h2>

                {isLoading ? (
                    <p>Loading...</p>
                ) : (
                    <div className="space-y-4">

                        {bookings.map((b) => (

                            <div
                                key={b.id}
                                className="border p-4 rounded-xl flex justify-between items-center"
                            >

                                <div>

                                    <p className="font-semibold">
                                        {b.vendor?.businessName}
                                    </p>

                                    <p className="text-sm text-gray-500">
                                        {b.eventDate}
                                    </p>

                                    <p className="font-bold text-red-600">
                                        ₹{b.vendor?.price}
                                    </p>

                                    <span className="text-sm bg-gray-200 px-3 py-1 rounded-full">
                                        {b.status}
                                    </span>

                                </div>

                                <div className="flex gap-2">

                                    {b.status === "REQUESTED" && (
                                        <>
                                            <button
                                                className="bg-green-500 text-white px-3 py-1 rounded"
                                                onClick={() => updateStatus(b.id, "CONFIRMED")}
                                            >
                                                ✔
                                            </button>

                                            <button
                                                className="bg-red-500 text-white px-3 py-1 rounded"
                                                onClick={() => updateStatus(b.id, "CANCELLED")}
                                            >
                                                ✖
                                            </button>
                                        </>
                                    )}

                                    <button
                                        className="bg-gray-400 text-white px-3 py-1 rounded"
                                        onClick={() => deleteBooking(b.id)}
                                    >
                                        🗑
                                    </button>

                                </div>

                            </div>

                        ))}
                            <div className="bg-white p-6 rounded-xl shadow mb-8">

                                <h2 className="text-lg font-semibold mb-4">
                                    Revenue from Confirmed Bookings
                                </h2>

                                <ResponsiveContainer width="100%" height={250}>
                                    <BarChart data={revenueData}>
                                        <XAxis dataKey="name" />
                                        <YAxis />
                                        <Tooltip />
                                        <Bar dataKey="revenue" fill="#ef4444" />
                                    </BarChart>
                                </ResponsiveContainer>

                            </div>

                    </div>
                )}

            </main>

            <Footer />

        </div>
    );
};

export default AdminBookings;