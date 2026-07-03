import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Users, UserPlus } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const AdminUsers = () => {
  const { data: profiles, isLoading } = useQuery({
    queryKey: ["admin-users"],
    queryFn: async () => {
      const { data } = await supabase.from("profiles").select("*").order("created_at", { ascending: false });
      return data ?? [];
    },
  });

  const report = useMemo(() => {
    if (!profiles) return { monthlyData: [], thisMonth: 0 };
    const monthlyCounts: Record<string, number> = {};
    const now = new Date();
    let thisMonth = 0;

    profiles.forEach((p) => {
      const d = new Date(p.created_at);
      const month = d.toLocaleDateString("en-IN", { month: "short", year: "2-digit" });
      monthlyCounts[month] = (monthlyCounts[month] || 0) + 1;
      if (d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()) thisMonth++;
    });

    return {
      monthlyData: Object.entries(monthlyCounts).map(([name, count]) => ({ name, count })).slice(-6),
      thisMonth,
    };
  }, [profiles]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container py-8">
        <h1 className="text-3xl font-serif font-bold mb-6">Manage Users</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Total Users</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold flex items-center gap-2"><Users className="h-5 w-5 text-accent" />{profiles?.length ?? 0}</p></CardContent></Card>
          <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">New This Month</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold flex items-center gap-2"><UserPlus className="h-5 w-5 text-green-600" />{report.thisMonth}</p></CardContent></Card>
          <Card>
            <CardHeader><CardTitle className="text-sm font-serif">User Signups by Month</CardTitle></CardHeader>
            <CardContent className="h-40">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={report.monthlyData}><XAxis dataKey="name" /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="count" fill="hsl(var(--accent))" radius={[4,4,0,0]} /></BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {isLoading ? <p>Loading...</p> : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Joined</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {profiles?.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium">{p.full_name || "—"}</TableCell>
                  <TableCell>{p.phone || "—"}</TableCell>
                  <TableCell>{new Date(p.created_at).toLocaleDateString("en-IN")}</TableCell>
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

export default AdminUsers;
