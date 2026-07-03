import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Trash2, Check, X, Pencil } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useNavigate } from "react-router-dom";

type Vendor = {
    id: number;
    businessName: string;
    category: string;
    location: string;
    price: number;
    status: string;
    imageUrl?: string;
};

const AdminVendors = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const { data: approved = [], isLoading } = useQuery<Vendor[]>({
        queryKey: ["approved-vendors"],
        queryFn: async () => {
            const res = await fetch("http://localhost:8081/api/vendor/approved", {
                headers: { Authorization: `Bearer ${token}` },
            });

            if (!res.ok) throw new Error("Failed");

            return res.json();
        },
    });

    const { data: pending = [] } = useQuery<Vendor[]>({
        queryKey: ["pending-vendors"],
        queryFn: async () => {
            const res = await fetch("http://localhost:8081/api/vendor/pending", {
                headers: { Authorization: `Bearer ${token}` },
            });

            if (!res.ok) throw new Error("Failed");

            return res.json();
        },
    });

    const deleteMutation = useMutation({
        mutationFn: async (id: number) => {
            if (!window.confirm("Delete this vendor?")) return;

            await fetch(`http://localhost:8081/api/vendor/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            });
        },
        onSuccess: () => queryClient.invalidateQueries(),
    });

    const approveMutation = useMutation({
        mutationFn: async (id: number) => {
            if (!window.confirm("Approve this vendor?")) return;

            await fetch(`http://localhost:8081/api/vendor/approve/${id}`, {
                method: "PUT",
                headers: { Authorization: `Bearer ${token}` },
            });
        },
        onSuccess: () => queryClient.invalidateQueries(),
    });

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-1 container py-8">
                <h1 className="text-3xl font-serif font-bold mb-8">
                    Admin Vendor Management
                </h1>

                <div className="mb-6">
                    <Button onClick={() => navigate("/admin/vendors/create")}>
                        + Create Vendor
                    </Button>
                </div>

                <h2 className="text-xl font-semibold mb-4">Pending Approvals</h2>

                {pending.length === 0 ? (
                    <p className="mb-8">No pending vendors.</p>
                ) : (
                    <Table className="mb-10">
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Location</TableHead>
                                <TableHead>Approve</TableHead>
                                <TableHead>Reject</TableHead>
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {pending.map((v) => (
                                <TableRow key={v.id}>
                                    <TableCell>{v.businessName}</TableCell>
                                    <TableCell>{v.location}</TableCell>

                                    <TableCell>
                                        <Button
                                            size="sm"
                                            className="bg-green-500"
                                            onClick={() => approveMutation.mutate(v.id)}
                                        >
                                            <Check className="h-4 w-4" />
                                        </Button>
                                    </TableCell>

                                    <TableCell>
                                        <Button
                                            size="sm"
                                            variant="destructive"
                                            onClick={() => deleteMutation.mutate(v.id)}
                                        >
                                            <X className="h-4 w-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}

                <h2 className="text-xl font-semibold mb-4">Approved Vendors</h2>

                {isLoading ? (
                    <p>Loading...</p>
                ) : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Image</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Location</TableHead>
                                <TableHead>Price</TableHead>
                                <TableHead>Edit</TableHead>
                                <TableHead>Delete</TableHead>
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {approved.map((vendor) => (
                                <TableRow key={vendor.id}>
                                    <TableCell>
                                        <img
                                            src={
                                                vendor.imageUrl ||
                                                "https://images.unsplash.com/photo-1519741497674-611481863552"
                                            }
                                            className="w-16 h-16 object-cover rounded"
                                        />
                                    </TableCell>

                                    <TableCell>{vendor.businessName}</TableCell>

                                    <TableCell>
                                        <Badge>{vendor.category}</Badge>
                                    </TableCell>

                                    <TableCell>{vendor.location}</TableCell>

                                    <TableCell>₹{vendor.price.toLocaleString()}</TableCell>

                                    <TableCell>
                                        <Button
                                            size="sm"
                                            onClick={() =>
                                                navigate(`/admin/vendors/edit/${vendor.id}`)
                                            }
                                        >
                                            <Pencil className="h-4 w-4" />
                                        </Button>
                                    </TableCell>

                                    <TableCell>
                                        <Button
                                            size="sm"
                                            variant="destructive"
                                            onClick={() => deleteMutation.mutate(vendor.id)}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
            </main>

            <Footer />
        </div>
    );
};

export default AdminVendors;