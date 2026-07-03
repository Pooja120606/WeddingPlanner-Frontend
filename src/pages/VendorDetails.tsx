import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { formatINR } from "@/lib/format";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin } from "lucide-react";


type Vendor = {
    id: number;
    businessName: string;
    location: string;
    price: number;
    category?: string;
    imageUrl?: string;
    description?: string;
    phone?: string;
    rating?: number;
};
const VendorDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const { data: vendor, isLoading } = useQuery<Vendor>({
        queryKey: ["vendor", id],
        queryFn: async () => {
            const response = await fetch(
                `http://localhost:8081/api/vendor/${id}`
            );

            if (!response.ok) {
                throw new Error("Failed to fetch vendor");
            }

            return response.json();
        },
    });
    const { data: similar = [] } = useQuery<Vendor[]>({
        queryKey: ["similar-vendors"],
        queryFn: async () => {
            const res = await fetch(
                "http://localhost:8081/api/vendor/approved"
            );

            if (!res.ok) throw new Error("Failed to fetch vendors");

            return res.json();
        },
    });
    if (isLoading) {
        return <div className="p-10 text-center">Loading vendor...</div>;
    }

    if (!vendor) {
        return <div className="p-10 text-center">Vendor not found</div>;
    }

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            {/* Banner */}
            <div className="relative h-80 md:h-[420px] overflow-hidden rounded-b-3xl">

                <img
                    src={
                        vendor.imageUrl ||
                        "https://images.unsplash.com/photo-1555244162-803834f70033"
                    }
                    alt={vendor.businessName}
                    className="w-full h-full object-cover"
                />

                {/* Back Button */}
                <button
                    onClick={() => navigate(-1)}
                    className="absolute top-6 left-6 bg-white px-4 py-2 rounded-lg shadow text-sm"
                >
                    ← Back
                </button>

                {/* Featured Badge */}
                <div className="absolute top-6 right-6 bg-yellow-400 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    ★ Featured
                </div>
            </div>

            <main className="flex-1 container max-w-3xl mx-auto py-10 px-4">

                {/* Category */}
                <p className="text-xs uppercase tracking-widest text-muted-foreground">
                    {vendor.category || "Wedding Service"}
                </p>

                {/* Vendor Name */}
                <h1 className="text-4xl md:text-5xl font-serif font-bold mt-3">
                    {vendor.businessName}
                </h1>

                {/* Rating */}
                <div className="flex items-center gap-2 mt-3">
                    <span className="text-yellow-500 font-semibold">
                        ⭐ {vendor.rating || 4.5}
                    </span>                    <span className="text-muted-foreground">(189 reviews)</span>
                </div>

                {/* Location + Phone */}
                <div className="mt-4 space-y-2 text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        {vendor.location}
                    </div>
                    <div>📞 {vendor.phone || "+91 98765 43211"}</div>                </div>

                {/* Price Box */}
                <div className="mt-6 bg-pink-50 border rounded-xl p-6 text-center shadow-sm">
                    <p className="text-sm text-muted-foreground">Starting From</p>
                    <p className="text-3xl font-bold text-primary">
                        {formatINR(vendor.price)}
                    </p>
                </div>

                {/* About */}
                <div className="mt-8">
                    <h2 className="font-semibold text-lg mb-2">About</h2>
                    <p className="text-muted-foreground leading-relaxed">
                        {vendor.description || "Premium wedding services tailored to your dream celebration."}
                    </p>
                </div>

                {/* Services */}
                <div className="mt-6">
                    <h2 className="font-semibold text-lg mb-2">Services</h2>
                    <ul className="space-y-2 text-muted-foreground">
                        <li>✔ Premium Package</li>
                        <li>✔ Customized Planning</li>
                        <li>✔ Experienced Team</li>
                        <li>✔ On-site Coordination</li>
                    </ul>
                </div>

                {/* Venue Highlights */}
                <div className="mt-10">

                    <h2 className="font-semibold text-xl mb-4">
                        Venue Highlights
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

                        <div className="bg-gray-100 p-5 rounded-xl text-center">
                            <p className="text-sm text-muted-foreground">Per Plate</p>
                            <p className="text-lg font-bold">
                                {formatINR(vendor.price)}
                            </p>
                        </div>

                        <div className="bg-gray-100 p-5 rounded-xl text-center">
                            <p className="text-sm text-muted-foreground">Seating</p>
                            <p className="text-lg font-bold">
                                100 - 300
                            </p>
                        </div>

                        <div className="bg-gray-100 p-5 rounded-xl text-center">
                            <p className="text-sm text-muted-foreground">Rooms</p>
                            <p className="text-lg font-bold">
                                50 - 80
                            </p>
                        </div>

                        <div className="bg-gray-100 p-5 rounded-xl text-center">
                            <p className="text-sm text-muted-foreground">Parking</p>
                            <p className="text-lg font-bold">
                                60 cars
                            </p>
                        </div>

                    </div>

                </div>

                {/* Gallery Section */}
                <div className="mt-10">

                    <h2 className="font-semibold text-xl mb-4">
                        Gallery
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

                        <img
                            src="https://plus.unsplash.com/premium_photo-1675851210855-e7727076e829?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d2VkZGluZyUyMGNvdXBsZXxlbnwwfHwwfHx8MA%3D%3D"
                            className="rounded-xl h-40 w-full object-cover"
                        />

                        <img
                            src="https://images.unsplash.com/photo-1618566864264-fb013f791da4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8d2VkZGluZyUyMGNvdXBsZXxlbnwwfHwwfHx8MA%3D%3D"
                            className="rounded-xl h-40 w-full object-cover"
                        />

                        <img
                            src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622"
                            className="rounded-xl h-40 w-full object-cover"
                        />

                        <img
                            src="https://media.istockphoto.com/id/2148525092/photo/indian-bride-and-groom-share-loving-glances-while-performing-the-wedding-rituals.webp?a=1&b=1&s=612x612&w=0&k=20&c=JNFD87HKNlCG6DVVDd0-3DXeQ7fPkUkiaWlb-gu1scE="
                            className="rounded-xl h-40 w-full object-cover"
                        />

                        <img
                            src="https://images.unsplash.com/photo-1523438885200-e635ba2c371e"
                            className="rounded-xl h-40 w-full object-cover"
                        />

                        <img
                            src="https://plus.unsplash.com/premium_photo-1666662656884-1ae73bd2c1cd?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                            className="rounded-xl h-40 w-full object-cover"
                        />

                    </div>

                </div>

                {/* Book Button */}
                <Button
                    className="w-full mt-8 text-lg py-6 hover:scale-[1.02] transition"
                    size="lg"
                    onClick={() => navigate(`/book?vendor=${vendor.id}`)}
                >
                    📅 Book Now
                </Button>
            </main>

         
            {/* Wedding Budget Planner */}

            <div className="mt-16 bg-primary/5 p-6 rounded-xl">

                <h2 className="text-xl font-semibold mb-4">
                    Wedding Budget Planner
                </h2>

                <div className="grid md:grid-cols-3 gap-4">

                    <div className="p-4 bg-white rounded-lg shadow-sm">
                        <p className="text-sm text-muted-foreground">
                            Estimated Guests
                        </p>
                        <p className="text-lg font-bold">
                            200 - 400
                        </p>
                    </div>

                    <div className="p-4 bg-white rounded-lg shadow-sm">
                        <p className="text-sm text-muted-foreground">
                            Avg Vendor Cost
                        </p>
                        <p className="text-lg font-bold">
                            {formatINR(vendor.price)}
                        </p>
                    </div>

                    <div className="p-4 bg-white rounded-lg shadow-sm">
                        <p className="text-sm text-muted-foreground">
                            Estimated Budget
                        </p>
                        <p className="text-lg font-bold text-primary">
                            {formatINR(vendor.price * 3)}
                        </p>
                    </div>

                </div>

            </div>

            {/* Client Reviews */}

            <div className="mt-16">

                <h2 className="text-xl font-semibold mb-6">
                    Client Reviews
                </h2>

                <div className="space-y-4">

                    <div className="border rounded-xl p-4">
                        <p className="text-yellow-500">⭐⭐⭐⭐⭐</p>
                        <p className="mt-2 text-muted-foreground">
                            Amazing service and great coordination during our wedding.
                        </p>
                        <p className="text-sm mt-2 font-semibold">
                            — Riya Sharma
                        </p>
                    </div>

                    <div className="border rounded-xl p-4">
                        <p className="text-yellow-500">⭐⭐⭐⭐</p>
                        <p className="mt-2 text-muted-foreground">
                            Professional team and beautiful decoration setup.
                        </p>
                        <p className="text-sm mt-2 font-semibold">
                            — Rahul Mehta
                        </p>
                    </div>

                    <div className="border rounded-xl p-4">
                        <p className="text-yellow-500">⭐⭐⭐⭐⭐</p>
                        <p className="mt-2 text-muted-foreground">
                            Highly recommended vendor for wedding events.
                        </p>
                        <p className="text-sm mt-2 font-semibold">
                            — Sneha Kapoor
                        </p>
                    </div>

                </div>

            </div>
            <Footer />
        </div>
    );
};

export default VendorDetails;