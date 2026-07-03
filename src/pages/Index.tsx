import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { MapPin, Camera, Utensils, Palette, Building, ArrowRight } from "lucide-react";

type Vendor = {
    id: number;
    businessName: string;
    location: string;
    price: number;
    imageUrl?: string;
};

const categories = [
    { key: "Venue", label: "Venues", icon: Building, desc: "Royal palaces & banquet halls" },
    { key: "Decoration", label: "Decorators", icon: Palette, desc: "Floral & theme decorations" },
    { key: "Photography", label: "Photographers", icon: Camera, desc: "Capture every moment" },
    { key: "Catering", label: "Catering", icon: Utensils, desc: "Multi-cuisine feasts" },
];

const cities = [
    { name: "Mumbai", image: "https://images.unsplash.com/photo-1595658658481-d53d3f999875" },
    { name: "Delhi", image: "https://images.unsplash.com/photo-1587474260584-136574528ed5" },
    { name: "Hyderabad", image: "https://images.unsplash.com/photo-1696941515998-d83f24967aca" },
    { name: "Jaipur", image: "https://plus.unsplash.com/premium_photo-1697729529902-276ab321f391?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8amFpcHVyJTIwY2l0eXxlbnwwfHwwfHx8MA%3D%3D" },
    { name: "Goa", image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z29hfGVufDB8fDB8fHww" },
    { name: "Bangalore", image: "https://images.unsplash.com/photo-1565018054866-968e244671af?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YmFuZ2Fsb3JlfGVufDB8fDB8fHww" }
];
const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Index = () => {

    const { data: vendors = [] } = useQuery<Vendor[]>({
        queryKey: ["featured-vendors"],
        queryFn: async () => {
            const res = await fetch("http://localhost:8081/api/vendor/approved");
            const data = await res.json();
            return data.slice(0, 4);
        },
    });

    return (
        <div className="min-h-screen flex flex-col">

            <Navbar />

            <main className="flex-1 relative overflow-hidden">
                <div className="absolute -top-40 -left-40 w-96 h-96 bg-pink-400/20 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-yellow-300/20 rounded-full blur-3xl animate-pulse"></div>

                {/* HERO */}
                <section className="relative overflow-hidden bg-gradient-to-r from-rose-900 via-rose-800 to-rose-900 py-32 text-center text-white">

                    <div
                        className="absolute inset-0 opacity-10"
                        style={{
                            backgroundImage:
                                "url('https://www.toptal.com/designers/subtlepatterns/uploads/moroccan-flower.png')",
                        }}
                    ></div>

                    <div className="absolute top-10 left-10 w-72 h-72 bg-pink-400/20 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-10 right-10 w-96 h-96 bg-yellow-300/20 rounded-full blur-3xl animate-pulse"></div>

                    <div className="container relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-yellow-400">
                            Plan Your Dream Wedding
                        </h1>

                        <p className="text-lg mb-10 text-white/80">
                            Discover the best wedding vendors across India
                        </p>
                        </motion.div>

                        <Link
                            to="/browse"
                            className="bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition inline-flex items-center"                        >
                            Explore Vendors <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>

                    </div>

                </section>


                {/* CATEGORY SECTION */}
                <section className="container py-20">

                    <h2 className="text-3xl font-serif font-bold text-center mb-10">
                        Browse by Category
                    </h2>

                    <motion.div
                        variants={stagger}
                        initial="hidden"
                        whileInView="show"
                        className="grid grid-cols-2 md:grid-cols-4 gap-6"
                    >

                        {categories.map((cat) => (
                            <motion.div key={cat.key} variants={fadeUp}>

                                <Link to={`/browse?category=${cat.key}`}>

                                    <div className="border border-gray-200 rounded-xl p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 bg-white">

                                        <cat.icon className="mx-auto mb-3 h-8 w-8 text-pink-600" />

                                        <p className="font-semibold">{cat.label}</p>

                                        <p className="text-xs text-gray-500">
                                            {cat.desc}
                                        </p>

                                    </div>

                                </Link>

                            </motion.div>
                        ))}

                    </motion.div>

                </section>

                <section className="bg-gradient-to-r from-rose-900 via-rose-800 to-rose-900 py-20 text-white">

                    <div className="container">

                        <h2 className="text-3xl font-serif font-bold text-center mb-12">
                            What Couples Say
                        </h2>

                        <div className="grid md:grid-cols-3 gap-8">

                            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 shadow-lg hover:scale-105 transition">
                                <p className="text-yellow-400 mb-2">★★★★★</p>
                                <p className="text-sm">
                                    "Vivah Planner made our dream wedding a reality.
                                    Every detail was perfect."
                                </p>

                                <div className="mt-4 font-semibold">
                                    Priya & Arjun
                                </div>

                                <p className="text-xs opacity-70">
                                    Jaipur
                                </p>
                            </div>

                            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 shadow-lg hover:scale-105 transition">
                                <p className="text-yellow-400 mb-2">★★★★★</p>
                                <p className="text-sm">
                                    "From venue to catering, everything was seamless.
                                    Highly recommended!"
                                </p>

                                <div className="mt-4 font-semibold">
                                    Sneha & Rahul
                                </div>

                                <p className="text-xs opacity-70">
                                    Mumbai
                                </p>
                            </div>

                            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 shadow-lg hover:scale-105 transition">
                                <p className="text-yellow-400 mb-2">★★★★★</p>
                                <p className="text-sm">
                                    "The Royal package exceeded all expectations.
                                    Truly magical experience."
                                </p>

                                <div className="mt-4 font-semibold">
                                    Anita & Vikram
                                </div>

                                <p className="text-xs opacity-70">
                                    Delhi
                                </p>
                            </div>

                        </div>

                    </div>

                </section>


                {/* POPULAR CITIES */}
                <section className="container py-20">

                    <h2 className="text-3xl font-serif font-bold text-center mb-10">
                        Popular Wedding Cities
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

                        {cities.map((city) => (
                            <Link key={city.name} to={`/browse?city=${city.name}`}>

                                <div className="relative h-32 overflow-hidden rounded-xl cursor-pointer group">

                                    <img
                                        src={city.image}
                                        className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                                    />

                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                        <span className="text-white font-semibold">
                                            {city.name}
                                        </span>
                                    </div>

                                </div>

                            </Link>
                        ))}

                    </div>

                </section>

                {/* TRUST SECTION */}

                <section className="bg-gray-50 py-16">

                    <div className="container text-center">

                        <h2 className="text-3xl font-serif font-bold mb-10">
                            Trusted by Couples Across India
                        </h2>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

                            <div>
                                <p className="text-4xl font-bold text-rose-600">500+</p>
                                <p className="text-sm text-gray-500 mt-2">Weddings Planned</p>
                            </div>

                            <div>
                                <p className="text-4xl font-bold text-rose-600">200+</p>
                                <p className="text-sm text-gray-500 mt-2">Trusted Vendors</p>
                            </div>

                            <div>
                                <p className="text-4xl font-bold text-rose-600">50+</p>
                                <p className="text-sm text-gray-500 mt-2">Cities Covered</p>
                            </div>

                            <div>
                                <p className="text-4xl font-bold text-rose-600">4.8★</p>
                                <p className="text-sm text-gray-500 mt-2">Average Rating</p>
                            </div>

                        </div>

                    </div>

                </section>


                {/* FEATURED VENDORS */}
                {vendors.length > 0 && (

                    <section className="container py-20">

                        <h2 className="text-3xl font-serif font-bold text-center mb-10">
                            Top Vendors
                        </h2>

                        <motion.div
                            variants={stagger}
                            initial="hidden"
                            whileInView="show"
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                        >

                            {vendors.map((v) => (
                                <motion.div key={v.id} variants={fadeUp}>

                                    <Link to={`/vendor/${v.id}`}>

                                        <div className="border rounded-xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 bg-white">

                                            <img
                                                src={v.imageUrl || "https://images.unsplash.com/photo-1519741497674-611481863552"}
                                                className="w-full h-44 object-cover"
                                            />

                                            <div className="p-4">

                                                <h3 className="font-bold text-lg">
                                                    {v.businessName}
                                                </h3>

                                                <div className="flex items-center text-sm text-gray-500 mt-1">
                                                    <MapPin className="h-3 w-3 mr-1" />
                                                    {v.location}
                                                </div>

                                                <p className="text-pink-600 font-semibold mt-2">
                                                    ₹{v.price}
                                                </p>

                                            </div>

                                        </div>

                                    </Link>

                                </motion.div>
                            ))}

                        </motion.div>

                    </section>

                )}

            </main>

            <section className="py-20 text-center">

                <h2 className="text-3xl font-serif font-bold mb-6">
                    Ready to Plan Your Dream Wedding?
                </h2>

                <p className="mb-8 text-gray-500">
                    Join hundreds of happy couples who trusted our platform.
                </p>

                <Link to="/browse">
                    <button className="bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition">
                        Start Planning
                    </button>
                </Link>

            </section>


            <Footer />

        </div>
    );
};

export default Index;
