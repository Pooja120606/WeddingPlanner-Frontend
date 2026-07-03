import { useState, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { Plus, Trash2, Image } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const COLORS = ["#d4a853", "#8b1a1a", "#4f7942", "#b22222", "#6b5b95"];

const AdminGallery = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [caption, setCaption] = useState("");
  const [category, setCategory] = useState("general");

  const { data: photos, isLoading } = useQuery({
    queryKey: ["admin-gallery"],
    queryFn: async () => {
      const { data } = await supabase.from("gallery").select("*").order("created_at", { ascending: false });
      return data ?? [];
    },
  });

  const report = useMemo(() => {
    if (!photos) return { categoryData: [], total: 0 };
    const catCounts: Record<string, number> = {};
    photos.forEach((p) => {
      const cat = p.category || "general";
      catCounts[cat] = (catCounts[cat] || 0) + 1;
    });
    return {
      categoryData: Object.entries(catCounts).map(([name, value]) => ({ name, value })),
      total: photos.length,
    };
  }, [photos]);

  const addMutation = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("gallery").insert({ image_url: imageUrl, caption, category, uploaded_by: user?.id });
      if (error) throw error;
    },
    onSuccess: () => {
      toast({ title: "Photo added!" });
      queryClient.invalidateQueries({ queryKey: ["admin-gallery"] });
      setOpen(false);
      setImageUrl("");
      setCaption("");
      setCategory("general");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("gallery").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast({ title: "Photo deleted!" });
      queryClient.invalidateQueries({ queryKey: ["admin-gallery"] });
    },
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-serif font-bold">Manage Gallery</h1>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button><Plus className="h-4 w-4 mr-1" /> Add Photo</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle className="font-serif">Add Photo</DialogTitle></DialogHeader>
              <div className="space-y-3">
                <div><Label>Image URL</Label><Input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://..." /></div>
                <div><Label>Caption</Label><Input value={caption} onChange={(e) => setCaption(e.target.value)} /></div>
                <div><Label>Category</Label><Input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="e.g. wedding, mehndi, sangeet" /></div>
                <Button className="w-full" onClick={() => addMutation.mutate()} disabled={addMutation.isPending || !imageUrl}>
                  {addMutation.isPending ? "Adding..." : "Add Photo"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Report Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Total Photos</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold flex items-center gap-2"><Image className="h-5 w-5 text-accent" />{report.total}</p></CardContent></Card>
          <Card className="md:col-span-2">
            <CardHeader><CardTitle className="text-sm font-serif">Photos by Category</CardTitle></CardHeader>
            <CardContent className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart><Pie data={report.categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={60} label>{report.categoryData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}</Pie><Legend /><Tooltip /></PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {isLoading ? <p>Loading...</p> : (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {photos?.map((p) => (
              <div key={p.id} className="relative group rounded-lg overflow-hidden border border-accent/20">
                <img src={p.image_url} alt={p.caption || ""} className="w-full h-48 object-cover" />
                <div className="p-2">
                  <p className="text-sm text-muted-foreground truncate">{p.caption || "No caption"}</p>
                  <p className="text-xs text-muted-foreground">{p.category || "general"}</p>
                </div>
                <Button
                  size="sm"
                  variant="destructive"
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => deleteMutation.mutate(p.id)}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default AdminGallery;
