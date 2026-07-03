import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MapPin, Search } from "lucide-react";
import { motion } from "framer-motion";

type Vendor = {
    id: number;
    businessName: string;
    location: string;
    price: number;
    category: string;
    imageUrl?: string;
};

const cities = [
    "Mumbai",
    "Delhi",
    "Hyderabad",
    "Bangalore",
    "Chennai",
    "Jaipur",
    "Goa",
    "Kolkata",
    "Ahmedabad",
    "Pune"
];
const categories = [
    "Venue",
    "Photography",
    "Decoration",
    "Catering",
    "Mehendi",
    "Makeup",
];

const Browse = () => {
    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [city, setCity] = useState<string | null>(null);
    const [category, setCategory] = useState<string | null>(null);

    const [selectedVendors, setSelectedVendors] = useState<Vendor[]>([]);
    const [totalPrice, setTotalPrice] = useState(0);

    const { data: vendors = [], isLoading } = useQuery<Vendor[]>({
        queryKey: ["vendors"],
        queryFn: async () => {
            const res = await fetch("http://localhost:8081/api/vendor/approved");
            if (!res.ok) throw new Error("Failed to fetch vendors");
            return res.json();
        },
    });

    const filtered = vendors.filter((v) => {
        return (
            (city ? v.location === city : true) &&
            (category ? v.category === category : true) &&
            (v.businessName.toLowerCase().includes(search.toLowerCase()) ||
                v.location.toLowerCase().includes(search.toLowerCase()))
        );
    });

    const toggleVendor = (vendor: Vendor) => {
        const exists = selectedVendors.find((v) => v.id === vendor.id);

        let updated;

        if (exists) {
            updated = selectedVendors.filter((v) => v.id !== vendor.id);
        } else {
            const categoryExists = selectedVendors.find(
                (v) => v.category === vendor.category
            );

            if (categoryExists) {
                alert("You can only select one vendor per category.");
                return;
            }

            updated = [...selectedVendors, vendor];
        }

        setSelectedVendors(updated);

        const total = updated.reduce((sum, v) => sum + v.price, 0);

        setTotalPrice(total);
    };

    const confirmBooking = () => {
        if (selectedVendors.length === 0) {
            alert("Please select at least one service.");
            return;
        }

        navigate("/book", {
            state: {
                vendors: selectedVendors,
                total: totalPrice,
            },
        });
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-1 container py-12 flex gap-10 items-start">

                {/* FILTER PANEL */}

                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-64 border rounded-xl p-6 h-fit"
                >
                    <h2 className="font-bold mb-4">Filters</h2>

                    <div className="mb-6">
                        <p className="font-semibold mb-2">City</p>

                        {cities.map((c) => (
                            <div key={c} className="mb-2">
                                <button
                                    onClick={() => setCity(c)}
                                    className={`text-sm ${city === c ? "font-bold text-pink-600" : ""
                                        }`}
                                >
                                    {c}
                                </button>
                            </div>
                        ))}

                        <button
                            className="text-xs text-gray-500 mt-2"
                            onClick={() => setCity(null)}
                        >
                            Clear
                        </button>
                    </div>

                    <div>
                        <p className="font-semibold mb-2">Category</p>

                        <div className="flex flex-wrap gap-2">
                            {categories.map((cat) => (
                                <motion.button
                                    key={cat}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setCategory(cat)}
                                    className={`px-3 py-1 rounded-full text-sm border transition-all duration-200 ${category === cat
                                            ? "bg-pink-600 text-white border-pink-600"
                                            : "bg-gray-100 hover:bg-pink-100"
                                        }`}
                                >
                                    {cat}
                                </motion.button>
                            ))}
                        </div>

                        <button
                            className="text-xs text-gray-500 mt-2"
                            onClick={() => setCategory(null)}
                        >
                            Clear
                        </button>
                    </div>
                </motion.div>

                {/* VENDOR SECTION */}

                <div className="flex-1">

                    <div className="relative mb-8 max-w-md">
                        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />

                        <Input
                            placeholder="Search vendors..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-10"
                        />
                    </div>

                    {isLoading ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {Array.from({ length: 6 }).map((_, i) => (
                                <div key={i} className="animate-pulse border rounded-xl p-4 space-y-4">
                                    <div className="h-40 bg-gray-200 rounded"></div>
                                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                                    <div className="h-8 bg-gray-200 rounded"></div>
                                </div>
                            ))}
                        </div>
                    ) : filtered.length === 0 ? (
                        <p>No vendors found.</p>
                    ) : (
                        <>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                                {filtered.map((v) => (

                                    <motion.div
                                        key={v.id}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.98 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <Card className="cursor-pointer overflow-hidden rounded-xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 bg-white">
                                            <div className="overflow-hidden">
                                                <img
                                                    src={
                                                        v.imageUrl ||
                                                        "https://images.unsplash.com/photo-1519741497674-611481863552"
                                                    }
                                                    alt={v.businessName}
                                                    className="w-full h-44 object-cover transition-transform duration-500 hover:scale-110"
                                                />
                                            </div>

                                            <CardContent className="p-5">

                                                <h3 className="font-bold text-lg">
                                                    {v.businessName}
                                                </h3>

                                                <div className="flex items-center text-sm text-gray-500 mt-2">
                                                    <MapPin className="h-4 w-4 mr-1" />
                                                    {v.location}
                                                </div>

                                                <p className="mt-2 text-sm bg-gray-100 inline-block px-2 py-1 rounded">
                                                    {v.category}
                                                </p>

                                                <p className="mt-3 font-bold text-lg text-pink-600">
                                                    ₹{v.price.toLocaleString()}
                                                </p>

                                                <Button
                                                    className={`mt-3 w-full ${selectedVendors.find((sv) => sv.id === v.id)
                                                            ? "bg-red-500"
                                                            : "bg-[#7a1f2b] hover:bg-[#5a1620]"
                                                        }`}
                                                    onClick={() => toggleVendor(v)}
                                                >
                                                    {selectedVendors.find(
                                                        (sv) => sv.id === v.id
                                                    )
                                                        ? "Remove"
                                                        : "Add to Booking"}
                                                </Button>

                                                <Button
                                                    className="mt-2 w-full"
                                                    onClick={() =>
                                                        navigate(`/vendor/${v.id}`)
                                                    }
                                                >
                                                    View Details
                                                </Button>

                                            </CardContent>
                                        </Card>
                                    </motion.div>

                                ))}
                            </div>

                                    {/* BOOKING SUMMARY */}

                                    <div className="max-w-4xl mx-auto">
                                        <motion.div
                                            initial={{ opacity: 0, y: 40 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.6 }}
                                            className="fixed bottom-0 left-0 right-0 z-50 border-t bg-white shadow-xl py-3"                                        >
                                            <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">

                                                {/* LEFT: Summary */}
                                                <div>
                                                    <h2 className="font-semibold text-sm">Booking Summary</h2>

                                                    {selectedVendors.length === 0 ? (
                                                        <p className="text-gray-500 text-xs">No services selected</p>
                                                    ) : (
                                                        <p className="text-xs text-gray-600">
                                                            {selectedVendors.length} services selected
                                                        </p>
                                                    )}
                                                </div>

                                                {/* MIDDLE: Total */}
                                                <div className="font-bold text-lg text-pink-600">
                                                    ₹{totalPrice.toLocaleString()}
                                                </div>

                                                {/* RIGHT: Button */}
                                                <Button
                                                    className="bg-pink-600 hover:bg-pink-700 px-6"
                                                    onClick={confirmBooking}
                                                >
                                                    Confirm
                                                </Button>

                                            </div>
                                        </motion.div>
                                    </div>
                        </>
                    )}
                        
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Browse;