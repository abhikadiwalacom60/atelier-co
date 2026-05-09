import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { toast } from "sonner";
import Layout from "@/components/layout/Layout";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { whatsappLink } from "@/lib/whatsapp";

const tradeSchema = z.object({
  name: z.string().min(2, "Name required"),
  firm: z.string().min(2, "Firm/Studio name required"),
  role: z.string().min(1, "Please select your role"),
  phone: z.string().min(10, "Valid phone number required"),
  email: z.string().email("Valid email required"),
  location: z.string().min(2, "Location required"),
  projectTypes: z.string().min(10, "Please describe your typical projects"),
  annualBudget: z.string().min(1, "Please select your typical annual budget"),
  message: z.string().optional(),
});

type TradeForm = z.infer<typeof tradeSchema>;

const BENEFITS = [
  { label: "20% Trade Discount", description: "On the entire Atelier & Co. collection, applied to all orders." },
  { label: "Dedicated Trade Representative", description: "A single point of contact who knows your projects and preferences." },
  { label: "Priority Project Support", description: "Expedited lead times and dedicated installation coordination for project orders." },
  { label: "Exclusive Preview Access", description: "First access to new collections, showroom events, and supplier visits before public release." },
  { label: "Sample Loan Programme", description: "Borrow material and finish samples for client presentations at no charge." },
  { label: "Project Invoicing", description: "Consolidated invoicing for multi-piece and multi-delivery project orders." },
];

export default function TradePage() {
  const form = useForm<TradeForm>({
    resolver: zodResolver(tradeSchema),
    defaultValues: { name: "", firm: "", role: "", phone: "", email: "", location: "", projectTypes: "", annualBudget: "", message: "" },
  });

  const onSubmit = (data: TradeForm) => {
    const msg = `Hello! I'd like to apply for the Atelier & Co. Trade Programme. Name: ${data.name}, Firm: ${data.firm}, Role: ${data.role}, Phone: ${data.phone}, Email: ${data.email}, Location: ${data.location}, Projects: ${data.projectTypes}, Annual Budget: ${data.annualBudget}${data.message ? `, Message: ${data.message}` : ""}.`;
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
    toast.success("Your application is being sent via WhatsApp");
    form.reset();
  };

  return (
    <Layout>
      <div className="max-w-screen-xl mx-auto px-4 py-16">
        <div className="text-center mb-20">
          <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-4">For Design Professionals</p>
          <h1 className="font-serif text-5xl md:text-6xl">Trade Programme</h1>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto leading-relaxed">
            A dedicated programme for architects, interior designers, and property developers who specify Atelier & Co. pieces for their clients.
          </p>
        </div>

        {/* Benefits */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {BENEFITS.map((b, i) => (
            <motion.div
              key={b.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="border border-border p-8"
            >
              <h3 className="font-serif text-xl mb-3">{b.label}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{b.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Eligibility */}
        <div className="max-w-2xl mx-auto mb-20">
          <h2 className="font-serif text-3xl mb-6">Eligibility</h2>
          <div className="space-y-3 text-sm text-muted-foreground">
            {[
              "Registered interior designers, architects, or design firms with a verifiable portfolio",
              "Property developers with a minimum of two residential or commercial projects annually",
              "Hospitality professionals specifying furniture for hotels, resorts, or serviced apartments",
              "Procurement professionals acting on behalf of qualifying firms",
            ].map(item => (
              <div key={item} className="flex items-start gap-3">
                <span className="w-1 h-1 rounded-full bg-primary mt-2 shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Application form */}
        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl mb-8">Apply for Trade Membership</h2>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Full Name</FormLabel>
                    <FormControl><Input {...field} data-testid="input-trade-name" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="firm" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Firm / Studio Name</FormLabel>
                    <FormControl><Input {...field} data-testid="input-trade-firm" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <FormField control={form.control} name="role" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Your Role</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-trade-role"><SelectValue placeholder="Select role" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="interior-designer">Interior Designer</SelectItem>
                        <SelectItem value="architect">Architect</SelectItem>
                        <SelectItem value="property-developer">Property Developer</SelectItem>
                        <SelectItem value="hospitality">Hospitality Professional</SelectItem>
                        <SelectItem value="procurement">Procurement Professional</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="annualBudget" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Typical Annual Furniture Budget</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder="Select range" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="5-15L">₹5L – ₹15L</SelectItem>
                        <SelectItem value="15-50L">₹15L – ₹50L</SelectItem>
                        <SelectItem value="50L-1Cr">₹50L – ₹1Cr</SelectItem>
                        <SelectItem value="1Cr+">₹1Cr+</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <FormField control={form.control} name="phone" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Phone</FormLabel>
                    <FormControl><Input {...field} type="tel" data-testid="input-trade-phone" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Email</FormLabel>
                    <FormControl><Input {...field} type="email" data-testid="input-trade-email" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>
              <FormField control={form.control} name="location" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">City / Location</FormLabel>
                  <FormControl><Input {...field} placeholder="Mumbai, Bangalore, Delhi..." /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="projectTypes" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Describe Your Typical Projects</FormLabel>
                  <FormControl><Textarea {...field} rows={3} placeholder="Residential apartments, luxury villas, boutique hotels..." data-testid="input-trade-projects" /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="message" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Anything else you'd like us to know? (optional)</FormLabel>
                  <FormControl><Textarea {...field} rows={2} /></FormControl>
                </FormItem>
              )} />
              <Button type="submit" size="lg" className="w-full tracking-widest uppercase text-xs" data-testid="button-submit-trade">
                Submit Application
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </Layout>
  );
}
