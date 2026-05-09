import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import Layout from "@/components/layout/Layout";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/whatsapp";

const inquirySchema = z.object({
  name: z.string().min(2, "Name required"),
  phone: z.string().min(10, "Valid phone number required"),
  email: z.string().email("Valid email required"),
  productInterest: z.string().optional(),
  message: z.string().min(10, "Please describe your inquiry in at least 10 characters"),
});

type InquiryFormValues = z.infer<typeof inquirySchema>;

export default function InquiryPage() {
  const form = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: { name: "", phone: "", email: "", productInterest: "", message: "" },
  });

  const onSubmit = (data: InquiryFormValues) => {
    const msg = `Hello! I have a general inquiry. Name: ${data.name}, Phone: ${data.phone}, Email: ${data.email}${data.productInterest ? `, Product Interest: ${data.productInterest}` : ""}, Message: ${data.message}`;
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
    toast.success("Redirecting to WhatsApp");
    form.reset();
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-4 py-20">
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-4">Get in Touch</p>
          <h1 className="font-serif text-5xl">General Inquiry</h1>
          <p className="text-muted-foreground mt-4 leading-relaxed">
            Have a question? We would love to hear from you. All inquiries are handled personally and usually responded to within one business day.
          </p>
        </div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <FormField control={form.control} name="name" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Your Name</FormLabel>
                  <FormControl><Input {...field} data-testid="input-inquiry-name" /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="phone" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Phone</FormLabel>
                  <FormControl><Input {...field} type="tel" data-testid="input-inquiry-phone" /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
            <FormField control={form.control} name="email" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Email</FormLabel>
                <FormControl><Input {...field} type="email" data-testid="input-inquiry-email" /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="productInterest" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Product of Interest (optional)</FormLabel>
                <FormControl><Input {...field} placeholder="e.g. Florence Linen Sectional" /></FormControl>
              </FormItem>
            )} />
            <FormField control={form.control} name="message" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Your Message</FormLabel>
                <FormControl><Textarea {...field} rows={5} placeholder="How can we help you?" data-testid="input-inquiry-message" /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <Button type="submit" size="lg" className="w-full tracking-widest uppercase text-xs" data-testid="button-submit-inquiry">
              Send via WhatsApp
            </Button>
          </form>
        </Form>
      </div>
    </Layout>
  );
}
