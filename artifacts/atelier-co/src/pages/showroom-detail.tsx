import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { MapPin, Clock, Phone, MessageCircle, ArrowLeft } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import Layout from "@/components/layout/Layout";
import ProductCard from "@/components/ProductCard";
import { getShowroomById } from "@/data/showrooms";
import { getProductBySlug } from "@/data/products";
import { whatsappLink, showroomMessage } from "@/lib/whatsapp";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const appointmentSchema = z.object({
  name: z.string().min(2, "Name required"),
  phone: z.string().min(10, "Valid phone number required"),
  date: z.string().min(1, "Preferred date required"),
  message: z.string().optional(),
});

type AppointmentForm = z.infer<typeof appointmentSchema>;

export default function ShowroomDetailPage() {
  const { id } = useParams<{ id: string }>();
  const showroom = getShowroomById(id || "");

  const form = useForm<AppointmentForm>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: { name: "", phone: "", date: "", message: "" },
  });

  if (!showroom) {
    return (
      <Layout>
        <div className="max-w-screen-xl mx-auto px-4 py-20 text-center">
          <h1 className="font-serif text-4xl mb-4">Showroom Not Found</h1>
          <Link href="/showrooms" className="text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground">
            View All Showrooms
          </Link>
        </div>
      </Layout>
    );
  }

  const displayedProducts = showroom.productSlugs
    .map(slug => getProductBySlug(slug))
    .filter(Boolean) as ReturnType<typeof getProductBySlug>[];

  const onSubmit = (data: AppointmentForm) => {
    const msg = `Hello! I'd like to book an appointment at ${showroom.name}. Name: ${data.name}, Phone: ${data.phone}, Preferred Date: ${data.date}${data.message ? `, Notes: ${data.message}` : ""}.`;
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
    toast.success("Redirecting to WhatsApp to confirm your appointment");
    form.reset();
  };

  return (
    <Layout>
      {/* Hero */}
      <div className="relative h-72 md:h-96 overflow-hidden">
        <img src={showroom.image} alt={showroom.name} className="w-full h-full object-cover" loading="eager" />
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16 max-w-screen-xl mx-auto">
          <Link href="/showrooms" className="flex items-center gap-2 text-background/70 text-xs tracking-widest uppercase mb-4 hover:text-background transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            All Showrooms
          </Link>
          <h1 className="font-serif text-3xl md:text-5xl text-background">{showroom.name}</h1>
          <p className="text-background/70 mt-2">{showroom.suburb}, {showroom.city}</p>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-16 grid lg:grid-cols-3 gap-16">
        {/* Main */}
        <div className="lg:col-span-2">
          <p className="text-muted-foreground leading-relaxed mb-10">{showroom.description}</p>

          <div className="grid sm:grid-cols-3 gap-6 mb-16 border border-border p-6">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
              <div>
                <p className="text-xs tracking-widest uppercase text-muted-foreground mb-1">Address</p>
                <p className="text-sm">{showroom.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
              <div>
                <p className="text-xs tracking-widest uppercase text-muted-foreground mb-1">Hours</p>
                <p className="text-sm">{showroom.hours}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
              <div>
                <p className="text-xs tracking-widest uppercase text-muted-foreground mb-1">Phone</p>
                <p className="text-sm">{showroom.phone}</p>
              </div>
            </div>
          </div>

          {displayedProducts.length > 0 && (
            <>
              <h2 className="font-serif text-3xl mb-8">On Display</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {displayedProducts.map((product, i) => product && (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
              <div className="mt-8">
                <Link
                  href={`/shop/${showroom.state}/${showroom.city}`}
                  className="text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors border-b border-border pb-1"
                >
                  Shop all pieces from {showroom.city}
                </Link>
              </div>
            </>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <a
            href={whatsappLink(showroomMessage(showroom))}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full bg-foreground text-background py-4 text-sm tracking-widest uppercase hover:bg-foreground/90 transition-colors"
            data-testid="link-book-visit"
          >
            <MessageCircle className="w-4 h-4" />
            Book a Visit via WhatsApp
          </a>

          <div className="border border-border p-6">
            <h3 className="font-serif text-xl mb-6">Schedule an Appointment</h3>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Your Name</FormLabel>
                      <FormControl><Input {...field} placeholder="Full name" data-testid="input-appointment-name" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Phone</FormLabel>
                      <FormControl><Input {...field} placeholder="+91 XXXXX XXXXX" type="tel" data-testid="input-appointment-phone" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Preferred Date</FormLabel>
                      <FormControl><Input {...field} type="date" data-testid="input-appointment-date" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Notes (optional)</FormLabel>
                      <FormControl><Textarea {...field} placeholder="What are you looking for?" rows={3} /></FormControl>
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full tracking-widest uppercase text-xs" data-testid="button-submit-appointment">
                  Request Appointment
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </Layout>
  );
}
