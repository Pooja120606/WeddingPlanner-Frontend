import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getUserRole } from "@/utils/jwt";

type Vendor = {
    id: number;
    businessName: string;
    location: string;
};

const AdminDashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const role = getUserRole();

    const [checkedAuth, setCheckedAuth] = useState(false);

    useEffect(() => {
        setCheckedAuth(true);
    }, [user]);

    useEffect(() => {
        if (!checkedAuth) return;

        if (!user) {
            navigate("/auth");
        } else if (role !== "ADMIN") {
            navigate("/");
        }
    }, [checkedAuth, user, role, navigate]);

    const { data: vendors = [], refetch, isLoading } = useQuery<Vendor[]>({
        queryKey: ["pending-vendors"],
        queryFn: async () => {
            const token = localStorage.getItem("token");

            const response = await fetch(
                "http://localhost:8081/api/vendor/pending",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (!response.ok) {
                throw new Error("Failed to fetch vendors");
            }

            return response.json();
        },
        enabled: checkedAuth && !!user && role === "ADMIN",
    });

    const approveMutation = useMutation({
        mutationFn: async (vendorId: number) => {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `http://localhost:8081/api/vendor/approve/${vendorId}`,
                {
                    method: "PUT",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (!response.ok) {
                throw new Error("Failed to approve vendor");
            }
        },
        onSuccess: () => {
            refetch();
        },
    });

    if (!checkedAuth) {
        return <div className="p-10">Checking authentication...</div>;
    }

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-1 container py-10">

                <h1 className="text-3xl font-serif font-bold mb-6">
                    Admin Dashboard
                </h1>

                {/* Admin Navigation Buttons */}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

                    <button
                        onClick={() => navigate("/admin/vendors")}
                        className="bg-blue-600 text-white p-6 rounded-lg shadow hover:bg-blue-700"
                    >
                        📋 Manage Vendors
                    </button>

                    <button
                        onClick={() => navigate("/admin/bookings")}
                        className="bg-green-600 text-white p-6 rounded-lg shadow hover:bg-green-700"
                    >
                        📅 Manage Bookings
                    </button>

                    <button
                        onClick={() => navigate("/admin/reports")}
                        className="bg-purple-600 text-white p-6 rounded-lg shadow hover:bg-purple-700"
                    >
                        📊 Reports
                    </button>

                </div>

                {/* Pending Vendors Section */}

                <h2 className="text-xl font-semibold mb-4">
                    Pending Vendor Approvals
                </h2>

                {isLoading ? (
                    <p>Loading pending vendors...</p>
                ) : vendors.length > 0 ? (
                    <div className="space-y-4">
                        {vendors.map((v) => (
                            <Card key={v.id}>
                                <CardContent className="p-5 flex justify-between items-center">

                                    <div>
                                        <h3 className="font-semibold">{v.businessName}</h3>
                                        <p className="text-muted-foreground">{v.location}</p>
                                    </div>

                                    <Button
                                        onClick={() => approveMutation.mutate(v.id)}
                                    >
                                        Approve
                                    </Button>

                                </CardContent>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <p>No pending vendors.</p>
                )}

            </main>

            <Footer />
        </div>
    );
};

export default AdminDashboard;