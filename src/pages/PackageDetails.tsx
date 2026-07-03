import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { formatINR } from "@/lib/format";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type WeddingPackage = {
    id: number;
    name: string;
    description: string;
    price: number;
};

const PackageDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const { data: pkg, isLoading } = useQuery<WeddingPackage>({
        queryKey: ["package", id],
        queryFn: async () => {
            const response = await fetch(
                `http://localhost:8081/api/packages/${id}`
            );

            if (!response.ok) {
                throw new Error("Package not found");
            }

            return response.json();
        },
        enabled: !!id,
    });

    if (isLoading) return <div>Loading...</div>;

    if (!pkg) return <div>Package not found</div>;

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-1 container py-10 max-w-3xl">
                <h1 className="text-4xl font-serif font-bold mb-4">
                    {pkg.name}
                </h1>

                <p className="text-xl text-accent font-bold mb-6">
                    {formatINR(pkg.price)}
                </p>

                <p className="text-muted-foreground mb-8">
                    {pkg.description}
                </p>

                <Button
                    onClick={() => navigate(`/book?package=${pkg.id}`)}
                >
                    Book Now
                </Button>
            </main>

            <Footer />
        </div>
    );
};

export default PackageDetails;