import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { formatINR } from "@/lib/format";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Crown, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const packageImages: Record<string, string> = {
    "Basic Wedding Package":
        "https://images.unsplash.com/photo-1519741497674-611481863552",
    "Premium Wedding Package":
        "https://images.unsplash.com/photo-1505236858219-8359eb29e329",
    "Royal Wedding Package":
        "https://images.unsplash.com/photo-1529636798458-92182e662485",
    "Destination Wedding Package":
        "https://images.unsplash.com/photo-1530023367847-a683933f4172",
    "Intimate Ceremony Package":
        "https://images.unsplash.com/photo-1519225421980-715cb0215aed",
    "Luxury Elite Package":
        "https://images.unsplash.com/photo-1511285560929-80b456fea0bc",
};

type WeddingPackage = {
    id: number;
    name: string;
    description: string;
    price: number;
};

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Packages = () => {
    const { data: packages = [], isLoading } = useQuery<WeddingPackage[]>({
        queryKey: ["packages"],
        queryFn: async () => {
            const response = await fetch(
                "http://localhost:8081/api/packages"
            );

            if (!response.ok) {
                throw new Error("Failed to fetch packages");
            }

            return response.json();
        },
    });

    const middleIndex =
        packages.length > 1 ? Math.floor(packages.length / 2) : -1;

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-1">
                {/* Banner */}
                <section className="relative bg-primary py-14 overflow-hidden">
                    <div className="container relative z-10 text-center">
                        <Crown className="h-8 w-8 text-accent mx-auto mb-3" />
                        <h1 className="text-3xl md:text-5xl font-serif font-bold text-primary-foreground mb-3">
                            Wedding Packages
                        </h1>
                        <p className="text-primary-foreground/70 max-w-lg mx-auto">
                            Choose the perfect package for your dream celebration
                        </p>
                    </div>
                </section>

                <div className="container py-12">
                    {isLoading ? (
                        <div className="py-16 text-center">
                            <div className="inline-block w-8 h-8 border-4 border-accent/30 border-t-accent rounded-full animate-spin" />
                        </div>
                    ) : (
                        <motion.div
                            initial="hidden"
                            animate="show"
                            variants={{
                                hidden: {},
                                show: { transition: { staggerChildren: 0.12 } },
                            }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start"
                        >
                            {packages.map((pkg, i) => {
                                const isPopular =
                                    i === middleIndex && packages.length > 1;

                                return (
                                    <motion.div key={pkg.id} variants={fadeUp}>
                                        <Card
                                            className={`group relative overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 h-full ${isPopular
                                                    ? "border-accent border-2 shadow-xl shadow-accent/10"
                                                    : "border-accent/20"
                                                }`}
                                        >
                                            {/* Popular Badge */}
                                            {isPopular && (
                                                <div className="absolute top-0 right-0 bg-accent text-accent-foreground text-xs font-bold px-4 py-1.5 rounded-bl-xl z-10">
                                                    Most Popular
                                                </div>
                                            )}

                                            {/* Image Section */}
                                            <div className="relative h-56 overflow-hidden">
                                                <img
                                                    src={
                                                        packageImages[pkg.name] ||
                                                        "https://images.unsplash.com/photo-1529636798458-92182e662485"
                                                    }
                                                    alt={pkg.name}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                            </div>

                                            {/* Content */}
                                            <CardContent className="p-6">
                                                <h2 className="font-serif text-2xl font-bold mb-2">
                                                    {pkg.name}
                                                </h2>

                                                <p className="text-3xl font-bold text-accent mb-4">
                                                    {formatINR(pkg.price)}
                                                </p>

                                                <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                                                    {pkg.description}
                                                </p>

                                                <Button asChild className="w-full">
                                                    <Link to={`/package/${pkg.id}`}>
                                                        View Details
                                                    </Link>
                                                </Button>
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Packages;