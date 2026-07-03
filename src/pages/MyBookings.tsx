import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";
import { formatINR } from "@/lib/format";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";


/* Type for Booking */
type Booking = {
    id: number;
    eventDate: string;
    eventLocation: string;
    status: string;
};

const MyBookings = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const { data: bookings, isLoading } = useQuery<Booking[]>({
        queryKey: ["my-bookings"],
        queryFn: async () => {
            const token = localStorage.getItem("token");

            const response = await fetch(
                "http://localhost:8081/api/bookings/admin",
                //{
                   // headers: {
                    //    Authorization: `Bearer ${token}`,
                    //},
               // }
            );

            if (!response.ok) {
                throw new Error("Failed to fetch bookings");
            }

            return response.json();
        },
        enabled: !!user,
    });

    if (!user) {
        navigate("/auth");
        return null;
    }

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-1 container py-10">
                <h1 className="text-3xl font-serif font-bold mb-6">
                    My Bookings
                </h1>

                {isLoading ? (
                    <p>Loading bookings...</p>
                ) : bookings && bookings.length > 0 ? (
                    <div className="space-y-4">
                        {bookings.map((b) => (
                            <Card key={b.id} className="border-accent/20">
                                <CardContent className="p-5 space-y-2">
                                    <h3 className="font-semibold">
                                        Booking ID: {b.id}
                                    </h3>

                                    <p>Event Date: {b.eventDate}</p>
                                    <p>Location: {b.eventLocation}</p>

                                    <Badge>{b.status}</Badge>
                                </CardContent>
                            </Card>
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

export default MyBookings;