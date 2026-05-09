import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/whatsapp";

const PRESS = [
  { outlet: "Architectural Digest India", headline: "The 10 Indian Furniture Brands Redefining Luxury", date: "October 2024", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80" },
  { outlet: "Elle Decor India", headline: "Atelier & Co.: Where Indian Craft Meets Global Luxury", date: "September 2024", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80" },
  { outlet: "Vogue Living", headline: "The Furniture Platform Making Heirloom Collecting Accessible", date: "August 2024", image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80" },
  { outlet: "Forbes India", headline: "How Atelier & Co. is Building India's Luxury Furniture Market", date: "July 2024", image: "https://images.unsplash.com/photo-1567016526105-22da7c13161a?w=600&q=80" },
  { outlet: "The Hindu", headline: "Saving India's Craft Traditions, One Room at a Time", date: "June 2024", image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80" },
  { outlet: "Condé Nast Traveller India", headline: "The Showroom That Feels Like a Destination", date: "May 2024", image: "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?w=600&q=80" },
];

const pressSchema = z.object({
  name: z.string().min(2),
  outlet: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});
type PressForm = z.infer<typeof pressSchema>;

export default function PressPage() {
  const form = useForm<PressForm>({
    resolver: zodResolver(pressSchema),
    defaultValues: { name: "", outlet: "", email: "", message: "" },
  });

  const onSubmit = (data: PressForm) => {
    const msg = `Hello! I'm reaching out regarding press/media. Name: ${data.name}, Outlet: ${data.outlet}, Email: ${data.email}, Message: ${data.message}`;
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
    toast.success("Media inquiry sent");
    form.reset();
  };

  return (
    <Layout>
      <div className="max-w-screen-xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-4">Media & Press</p>
          <h1 className="font-serif text-5xl md:text-6xl">Press</h1>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {PRESS.map((item, i) => (
            <motion.div
              key={item.outlet}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="border border-border group"
              data-testid={`press-item-${i}`}
            >
              <div className="overflow-hidden aspect-video">
                <img src={item.image} alt={item.outlet} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <p className="text-xs tracking-widest uppercase text-primary mb-2">{item.outlet}</p>
                <h3 className="font-serif text-lg leading-snug mb-3">{item.headline}</h3>
                <p className="text-xs text-muted-foreground">{item.date}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-16 max-w-4xl mx-auto">
          <div>
            <h2 className="font-serif text-3xl mb-6">Brand Assets</h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Press-quality images, logos, and brand guidelines are available to accredited media. Please submit your request via the contact form and our PR team will be in touch within 24 hours.
            </p>
            <div className="space-y-3">
              {["High-resolution product photography", "Brand logos (SVG, PNG, EPS)", "Founder photography", "Showroom photography", "Brand guidelines PDF"].map(asset => (
                <div key={asset} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span className="w-1 h-1 rounded-full bg-primary shrink-0" />
                  {asset}
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-serif text-3xl mb-6">Media Contact</h2>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <FormField control={form.control} name="name" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Name</FormLabel>
                      <FormControl><Input {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="outlet" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Publication / Outlet</FormLabel>
                      <FormControl><Input {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Email</FormLabel>
                    <FormControl><Input {...field} type="email" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="message" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Your Request</FormLabel>
                    <FormControl><Textarea {...field} rows={4} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <Button type="submit" className="w-full tracking-widest uppercase text-xs" data-testid="button-submit-press">
                  Send Media Request
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </Layout>
  );
}
