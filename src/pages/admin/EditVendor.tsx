import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type Vendor = {
    id: number;
    businessName: string;
    category: string;
    location: string;
    price: number;
    imageUrl?: string;
};

const EditVendor = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [businessName, setBusinessName] = useState("");
    const [category, setCategory] = useState("");
    const [location, setLocation] = useState("");
    const [price, setPrice] = useState<number | "">("");
    const [imageUrl, setImageUrl] = useState("");

    const token = localStorage.getItem("token");

    useEffect(() => {

        fetch(`http://localhost:8081/api/vendor/${id}`)
            .then(res => res.json())
            .then(data => {

                setBusinessName(data.businessName);
                setCategory(data.category);
                setLocation(data.location);
                setPrice(data.price);
                setImageUrl(data.imageUrl || "");

            });

    }, [id]);

    const updateVendor = async () => {

        const response = await fetch(`http://localhost:8081/api/vendor/${id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },

            body: JSON.stringify({
                businessName,
                category,
                location,
                price,
                imageUrl
            })

        });

        if (response.ok) {
            alert("Vendor updated successfully");
            navigate("/admin/vendors");
        } else {
            alert("Update failed");
        }

    };

    return (

        <div className="min-h-screen flex flex-col">

            <Navbar />

            <main className="flex-1 container py-10 max-w-xl">

                <h1 className="text-3xl font-bold mb-6">
                    Edit Vendor
                </h1>

                <div className="space-y-4">

                    <Input
                        placeholder="Vendor Name"
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                    />

                    <Input
                        placeholder="Category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    />

                    <Input
                        placeholder="Location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                    />

                    <Input
                        type="number"
                        placeholder="Price"
                        value={price}
                        onChange={(e) => setPrice(Number(e.target.value))}
                    />

                    <Input
                        placeholder="Image URL"
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                    />

                    {imageUrl && (
                        <img
                            src={imageUrl}
                            alt="Vendor"
                            className="w-40 h-40 object-cover rounded"
                        />
                    )}

                    <Button
                        className="w-full"
                        onClick={updateVendor}
                    >
                        Update Vendor
                    </Button>

                </div>

            </main>

            <Footer />

        </div>

    );

};

export default EditVendor;