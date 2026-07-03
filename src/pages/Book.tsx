import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import { formatINR } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLocation } from "react-router-dom";

type Vendor = {
    id: number;
    businessName: string;
    location: string;
    price: number;
};

type WeddingPackage = {
    id: number;
    name: string;
    description: string;
    price: number;
};

const Book = () => {

    const location = useLocation();
    const { vendors = [], total = 0 } = location.state || {};

    const [searchParams] = useSearchParams();
    const packageId = searchParams.get("package");

    const navigate = useNavigate();
    const { toast } = useToast();

    const [eventDate, setEventDate] = useState("");
    const [notes, setNotes] = useState("");

    const token = localStorage.getItem("token");

    /* Fetch Vendor */
    

    /* Fetch Package */
    const { data: weddingPackage } = useQuery<WeddingPackage | null>({
        queryKey: ["package", packageId],
        queryFn: async () => {

            if (!packageId) return null;

            const response = await fetch(
                `http://localhost:8081/api/packages/${packageId}`
            );

            if (!response.ok) return null;

            return response.json();
        },
        enabled: !!packageId,
    });

    const totalPrice = total || weddingPackage?.price || 0;

    /* Booking API */
    const bookingMutation = useMutation({
        mutationFn: async () => {

            if (!token) throw new Error("Please login first");

            // 🔥 Loop through all vendors
            for (const v of vendors) {

                const response = await fetch(
                    `http://localhost:8081/api/bookings/create/${v.id}`,
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`,
                        },
                        body: JSON.stringify({
                            eventDate,
                            eventLocation: notes || "Not specified",
                        }),
                    }
                );

                if (!response.ok) throw new Error("Booking failed");
            }

            return true;
        },

        onSuccess: () => {
            toast({
                title: "Booking Successful 🎉",
                description: "All your bookings have been confirmed.",
            });

            navigate("/my-bookings");
        },

        onError: () => {
            toast({
                title: "Booking Failed",
                description: "Something went wrong while booking.",
            });
        }
    });

    if (!token) {
        return (
            <div className="min-h-screen flex flex-col">

                <Navbar />

                <main className="flex-1 container py-16 text-center">
                    <h1 className="text-2xl font-serif font-bold mb-4">
                        Please sign in to make a booking
                    </h1>

                    <Button onClick={() => navigate("/auth")}>
                        Sign In
                    </Button>
                </main>

                <Footer />

            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col">

            <Navbar />

            <main className="flex-1 container py-8 max-w-lg">

                <h1 className="text-3xl font-serif font-bold mb-6">
                    Book Your Wedding
                </h1>

                <Card className="border-accent/20">

                    <CardContent className="p-6 space-y-4">

                        {vendors.length > 0 && (
                            <div className="p-4 bg-muted rounded-lg">
                                <h3 className="font-bold mb-2">Selected Vendors</h3>

                                {vendors.map((v) => (
                                    <div key={v.id} className="flex justify-between">
                                        <span>{v.businessName}</span>
                                        <span>₹{v.price}</span>
                                    </div>
                                ))}
                            </div>
                        )}

                        {weddingPackage && (
                            <div className="p-4 bg-muted rounded-lg">

                                <h3 className="font-serif font-semibold">
                                    {weddingPackage.name}
                                </h3>

                                <p className="text-sm text-muted-foreground">
                                    {weddingPackage.description}
                                </p>

                                <p className="text-accent font-bold mt-1">
                                    {formatINR(weddingPackage.price)}
                                </p>

                            </div>
                        )}

                        <div className="space-y-2">

                            <Label>Event Date *</Label>

                            <Input
                                type="date"
                                value={eventDate}
                                onChange={(e) => setEventDate(e.target.value)}
                            />

                        </div>

                        <div className="space-y-2">

                            <Label>Special Requests</Label>

                            <Textarea
                                placeholder="Any special requests..."
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                            />

                        </div>

                        <div className="p-4 bg-secondary rounded-lg">

                            <div className="flex justify-between font-semibold">

                                <span>Total</span>

                                <span className="text-accent">
                                    {formatINR(totalPrice)}
                                </span>

                            </div>

                        </div>

                        <Button
                            className="w-full"
                            onClick={() => bookingMutation.mutate()}
                            disabled={!eventDate}
                        >
                            Confirm Booking
                        </Button>

                    </CardContent>

                </Card>

            </main>

            <Footer />

        </div>
    );
};

export default Book;