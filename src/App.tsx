import VendorDetails from "./pages/VendorDetails";
import CreateVendor from "./pages/admin/CreateVendor";
import Payment from "./pages/Payment";
import AdminReports from "./pages/admin/AdminReports";
import MyBookings from "@/pages/MyBookings";
import VendorBookings from "@/pages/VendorBookings";
import AdminDashboard from "@/pages/AdminDashboard";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import PackageDetails from "./pages/PackageDetails";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute, AdminRoute } from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Browse from "./pages/Browse";
import Packages from "./pages/Packages";
import Book from "./pages/Book";
import Gallery from "./pages/Gallery";
import Settings from "./pages/Settings";
import AdminBookings from "./pages/admin/AdminBookings";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminVendors from "./pages/admin/AdminVendors";
import AdminPackages from "./pages/admin/AdminPackages";
import AdminGallery from "./pages/admin/AdminGallery";
import NotFound from "./pages/NotFound";
import EditVendor from "./pages/admin/EditVendor";
import React from "react";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/admin/vendors/edit/:id" element={<EditVendor />} />
            <Route path="/vendor/:id" element={<VendorDetails />} />
            <Route path="/admin/vendors/create" element={<CreateVendor />} />
            <Route path="/package/:id" element={<PackageDetails />} />
            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="/admin/reports" element={<AdminReports />} />
            <Route path="/vendor-dashboard" element={<VendorBookings />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/" element={<Index />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/browse" element={<Browse />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/book" element={<ProtectedRoute><Book /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
            <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
            <Route path="/admin/bookings" element={<AdminRoute><AdminBookings /></AdminRoute>} />
            <Route path="/admin/users" element={<AdminRoute><AdminUsers /></AdminRoute>} />
            <Route path="/admin/vendors" element={<AdminRoute><AdminVendors /></AdminRoute>} />
            <Route path="/admin/packages" element={<AdminRoute><AdminPackages /></AdminRoute>} />
            <Route path="/admin/gallery" element={<AdminRoute><AdminGallery /></AdminRoute>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
