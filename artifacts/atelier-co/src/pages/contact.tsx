import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { MapPin, Phone, Clock } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/whatsapp";

const contactSchema = z.object({
  name: z.string().min(2, "Name required"),
  phone: z.string().min(10, "Valid phone required"),
  email: z.string().email("Valid email required"),
  message: z.string().min(10, "Message required"),
});

type ContactForm = z.infer<typeof contactSchema>;

const OFFICES = [
  { city: "Mumbai (Flagship)", address: "14 Linking Road, Bandra West, Mumbai 400050", hours: "Mon–Sat 10am–7pm" },
  { city: "Delhi", address: "Hauz Khas Village, New Delhi 110016", hours: "Mon–Sat 11am–7pm" },
  { city: "Bangalore", address: "100 Feet Road, Indiranagar, Bangalore 560038", hours: "Mon–Sat 10am–7pm" },
  { city: "Jaipur", address: "B-12 C-Scheme, Jaipur 302001", hours: "Mon–Sat 10am–6pm" },
];

export default function ContactPage() {
  const form = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", phone: "", email: "", message: "" },
  });

  const onSubmit = (data: ContactForm) => {
    const msg = `Hello! I'm reaching out via the Contact page. Name: ${data.name}, Phone: ${data.phone}, Email: ${data.email}, Message: ${data.message}`;
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
    toast.success("Redirecting to WhatsApp");
    form.reset();
  };

  return (
    <Layout>
      <div className="max-w-screen-xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-4">We Are Here</p>
          <h1 className="font-serif text-5xl md:text-6xl">Contact</h1>
        </div>
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Form */}
          <div>
            <h2 className="font-serif text-2xl mb-8">Send a Message</h2>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <FormField control={form.control} name="name" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Name</FormLabel>
                      <FormControl><Input {...field} data-testid="input-contact-name" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="phone" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Phone</FormLabel>
                      <FormControl><Input {...field} type="tel" /></FormControl>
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
                    <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Message</FormLabel>
                    <FormControl><Textarea {...field} rows={5} data-testid="input-contact-message" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <Button type="submit" size="lg" className="w-full tracking-widest uppercase text-xs" data-testid="button-submit-contact">
                  Send via WhatsApp
                </Button>
              </form>
            </Form>
          </div>

          {/* Showroom addresses */}
          <div>
            <h2 className="font-serif text-2xl mb-8">Showroom Addresses</h2>
            <div className="space-y-8">
              {OFFICES.map(office => (
                <div key={office.city} className="border-b border-border pb-8 last:border-0">
                  <h3 className="font-serif text-lg mb-3">{office.city}</h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                      <span>{office.address}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span>{office.hours}</span>
                    </div>
                  </div>
                </div>
              ))}
              <div className="border-t border-border pt-8">
                <p className="text-xs tracking-widest uppercase text-muted-foreground mb-3">WhatsApp</p>
                <a href={whatsappLink("Hello! I'd like to get in touch with Atelier & Co.")} target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors font-medium" data-testid="link-whatsapp-contact">
                  +91 99999 00000
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
