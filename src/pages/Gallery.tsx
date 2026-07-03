import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Camera, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Gallery = () => {
  const [selected, setSelected] = useState<{ image_url: string; caption: string | null } | null>(null);

  const { data: photos, isLoading } = useQuery({
    queryKey: ["gallery"],
    queryFn: async () => {
      const { data } = await supabase.from("gallery").select("*").order("created_at", { ascending: false });
      return data ?? [];
    },
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Banner */}
        <section className="relative bg-primary py-14 overflow-hidden">
          <div className="absolute inset-0 mandala-bg opacity-15" />
          <div className="container relative z-10 text-center">
            <Camera className="h-8 w-8 text-accent mx-auto mb-3" />
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-primary-foreground mb-3">Wedding Gallery</h1>
            <p className="text-primary-foreground/70 max-w-lg mx-auto">Beautiful moments from our celebrations</p>
          </div>
        </section>

        <div className="container py-12">
          {isLoading ? (
            <div className="py-16 text-center">
              <div className="inline-block w-8 h-8 border-4 border-accent/30 border-t-accent rounded-full animate-spin" />
            </div>
          ) : photos && photos.length > 0 ? (
            <motion.div
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
              className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5"
            >
              {photos.map((photo) => (
                <motion.div
                  key={photo.id}
                  variants={{ hidden: { opacity: 0, scale: 0.95 }, show: { opacity: 1, scale: 1 } }}
                  className="break-inside-avoid group cursor-pointer"
                  onClick={() => setSelected(photo)}
                >
                  <div className="relative rounded-xl overflow-hidden border border-accent/20 shadow-sm hover:shadow-xl transition-all duration-300">
                    <img
                      src={photo.image_url}
                      alt={photo.caption || "Wedding photo"}
                      className="w-full group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    {photo.caption && (
                      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <p className="text-white text-sm font-medium">{photo.caption}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-20">
              <Camera className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground text-lg">No photos yet. Check back soon!</p>
            </div>
          )}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setSelected(null)}
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors"
              >
                <X className="h-8 w-8" />
              </button>
              <motion.img
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                src={selected.image_url}
                alt={selected.caption || "Wedding photo"}
                className="max-w-full max-h-[85vh] rounded-xl shadow-2xl object-contain"
                onClick={(e) => e.stopPropagation()}
              />
              {selected.caption && (
                <p className="absolute bottom-8 text-white text-center text-lg font-serif">{selected.caption}</p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
};

export default Gallery;
