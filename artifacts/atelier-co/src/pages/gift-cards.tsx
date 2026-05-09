import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import Layout from "@/components/layout/Layout";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/whatsapp";
import { formatINR } from "@/lib/formatters";

const DENOMINATIONS = [5000, 10000, 25000, 50000, 100000];

const giftSchema = z.object({
  recipientName: z.string().min(2, "Recipient name required"),
  recipientEmail: z.string().email("Valid email required"),
  senderName: z.string().min(2, "Your name required"),
  message: z.string().optional(),
});

type GiftForm = z.infer<typeof giftSchema>;

export default function GiftCardsPage() {
  const [selected, setSelected] = useState<number>(25000);

  const form = useForm<GiftForm>({
    resolver: zodResolver(giftSchema),
    defaultValues: { recipientName: "", recipientEmail: "", senderName: "", message: "" },
  });

  const onSubmit = (data: GiftForm) => {
    const msg = `Hello! I'd like to purchase an Atelier & Co. gift card. Amount: ${formatINR(selected)}, For: ${data.recipientName} (${data.recipientEmail}), From: ${data.senderName}${data.message ? `, Message: ${data.message}` : ""}. Please advise on payment.`;
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
    toast.success("Redirecting to WhatsApp to complete your order");
    form.reset();
  };

  return (
    <Layout>
      <div className="max-w-screen-xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-4">The Perfect Gift</p>
          <h1 className="font-serif text-5xl md:text-6xl">Gift Cards</h1>
          <p className="text-muted-foreground mt-4 max-w-md mx-auto leading-relaxed">
            Give the gift of considered luxury. Atelier & Co. gift cards are redeemable against any piece in our collection, with no expiry date.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-start max-w-4xl mx-auto">
          {/* Left: Denomination + preview */}
          <div>
            <div className="aspect-[3/2] bg-foreground flex flex-col items-center justify-center mb-8 p-10 relative overflow-hidden">
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-6 left-6 w-20 h-20 border border-background/30 rounded-full" />
                <div className="absolute bottom-6 right-6 w-32 h-32 border border-background/20 rounded-full" />
              </div>
              <p className="text-xs tracking-[0.4em] text-background/60 uppercase mb-4">Atelier & Co.</p>
              <p className="font-serif text-5xl text-background mb-2">{formatINR(selected)}</p>
              <p className="text-xs text-background/50 tracking-widest">Gift Card · No Expiry</p>
            </div>

            <p className="text-xs tracking-widest uppercase text-muted-foreground mb-4">Select Amount</p>
            <div className="grid grid-cols-3 gap-3 mb-4">
              {DENOMINATIONS.map(d => (
                <button
                  key={d}
                  onClick={() => setSelected(d)}
                  className={`py-3 text-sm border transition-all ${selected === d ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground text-foreground"}`}
                  data-testid={`button-denomination-${d}`}
                >
                  {formatINR(d)}
                </button>
              ))}
            </div>

            <div className="bg-muted/40 border border-border p-5 text-sm text-muted-foreground space-y-2">
              <p>Gift cards are delivered digitally via WhatsApp and email.</p>
              <p>Redeemable on any Atelier & Co. product. No minimum order.</p>
              <p>Valid indefinitely — no expiry date.</p>
              <p>Cannot be exchanged for cash.</p>
            </div>
          </div>

          {/* Right: Recipient form */}
          <div>
            <h2 className="font-serif text-2xl mb-8">Recipient Details</h2>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <FormField control={form.control} name="recipientName" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Recipient's Name</FormLabel>
                    <FormControl><Input {...field} data-testid="input-gift-recipient-name" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="recipientEmail" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Recipient's Email</FormLabel>
                    <FormControl><Input {...field} type="email" data-testid="input-gift-recipient-email" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="senderName" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Your Name</FormLabel>
                    <FormControl><Input {...field} data-testid="input-gift-sender-name" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="message" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground">Personal Message (optional)</FormLabel>
                    <FormControl><Input {...field} placeholder="With love, on your new home..." /></FormControl>
                  </FormItem>
                )} />
                <Button type="submit" size="lg" className="w-full tracking-widest uppercase text-xs mt-4" data-testid="button-purchase-gift">
                  Purchase {formatINR(selected)} Gift Card
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </Layout>
  );
}
