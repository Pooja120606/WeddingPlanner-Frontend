import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type ReportRow = {
    [key: string]: string | number;
};

const AdminReports = () => {

    const [reportType, setReportType] = useState("");
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const [reportData, setReportData] = useState<ReportRow[]>([]);
    const generateReport = async () => {

        if (!reportType) {
            alert("Please select report type");
            return;
        }

        try {

            const response = await fetch(
                `http://localhost:8081/api/reports/${reportType}?from=${fromDate}&to=${toDate}`
            );

            if (!response.ok) {
                throw new Error("Failed to generate report");
            }

            const data = await response.json();

            setReportData(data);

        } catch (error) {
            alert("Error generating report");
        }

    };

    return (
        <div className="min-h-screen flex flex-col">

            <Navbar />

            <main className="flex-1 container py-10">

                <h1 className="text-3xl font-bold mb-6">
                    Generate Reports
                </h1>

                {/* Report Type */}

                <div className="mb-4">

                    <label className="block mb-2 font-semibold">
                        Select Report
                    </label>

                    <select
                        className="border p-2 rounded w-full"
                        value={reportType}
                        onChange={(e) => setReportType(e.target.value)}
                    >

                        <option value="">Choose Report</option>
                        <option value="vendors">Vendor Report</option>
                        <option value="bookings">Booking Report</option>
                        <option value="users">User Report</option>

                    </select>

                </div>

                {/* Date Range */}

                <div className="grid grid-cols-2 gap-4 mb-6">

                    <div>
                        <label className="block mb-2">From Date</label>

                        <Input
                            type="date"
                            value={fromDate}
                            onChange={(e) => setFromDate(e.target.value)}
                        />

                    </div>

                    <div>
                        <label className="block mb-2">To Date</label>

                        <Input
                            type="date"
                            value={toDate}
                            onChange={(e) => setToDate(e.target.value)}
                        />

                    </div>

                </div>

                <Button
                    className="bg-pink-600 hover:bg-pink-700"
                    onClick={generateReport}
                >
                    Generate Report
                </Button>
                {reportData.length > 0 && (

                    <div className="mt-8">

                        <h2 className="text-xl font-bold mb-4">
                            Report Results
                        </h2>

                        <table className="w-full border">

                            <thead className="bg-gray-100">

                                <tr>
                                    {Object.keys(reportData[0]).map((key) => (
                                        <th key={key} className="border p-2 text-left">
                                            {key}
                                        </th>
                                    ))}
                                </tr>

                            </thead>

                            <tbody>

                                {reportData.map((row, index) => (
                                    <tr key={index}>

                                        {Object.values(row).map((value, i) => {

                                            if (typeof value === "object" && value !== null) {

                                                const obj = value as Record<string, unknown>;

                                                return (
                                                    <td key={i} className="border p-2">
                                                        {String(obj["email"] || obj["name"] || obj["businessName"] || "N/A")}
                                                    </td>
                                                );
                                            }

                                            return (
                                                <td key={i} className="border p-2">
                                                    {String(value)}
                                                </td>
                                            );

                                        })}

                                    </tr>
                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </main>

            <Footer />

        </div>
    );
};

export default AdminReports;