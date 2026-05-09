import Layout from "@/components/layout/Layout";

export default function TermsPage() {
  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4 py-20">
        <div className="mb-14">
          <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-4">Legal</p>
          <h1 className="font-serif text-5xl">Terms of Use</h1>
          <p className="text-muted-foreground mt-4">Last updated: November 2024</p>
        </div>
        <div className="prose prose-sm dark:prose-invert max-w-none space-y-8 text-muted-foreground">
          <section>
            <h2 className="font-serif text-2xl text-foreground mb-4">1. Acceptance of Terms</h2>
            <p>By accessing and using the Atelier & Co. website (atelierco.in), you agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use our website.</p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-foreground mb-4">2. Nature of Our Service</h2>
            <p>Atelier & Co. is a discovery and inquiry platform for luxury home furnishings. We do not process payments through our website. All purchases are arranged via WhatsApp inquiry and completed through direct transactions between the buyer and Atelier & Co. or our partner sellers.</p>
            <p>Product availability, pricing, and lead times displayed on our website are indicative and subject to change. Final pricing and availability will be confirmed via WhatsApp at the time of inquiry.</p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-foreground mb-4">3. Intellectual Property</h2>
            <p>All content on this website — including text, photography, design, graphics, and product information — is the property of Atelier & Co. or its licensors and is protected by Indian and international copyright law. You may not reproduce, distribute, or create derivative works from this content without our written permission.</p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-foreground mb-4">4. Product Information</h2>
            <p>We take care to present accurate product information, but we cannot guarantee that descriptions, dimensions, or images are free from error. Natural materials such as marble, wood, and leather will vary in appearance from piece to piece — this is a feature, not a defect. We recommend visiting one of our showrooms to inspect pieces before purchase.</p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-foreground mb-4">5. Returns and Cancellations</h2>
            <p>Our return policy is as follows: Standard items may be returned within 14 days of delivery if in original, unused condition. Bespoke and custom-order items are non-returnable unless there is a manufacturing defect. Cancellations must be made within 48 hours of order confirmation. Shipping costs for returns are the responsibility of the buyer unless the item is defective.</p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-foreground mb-4">6. Limitation of Liability</h2>
            <p>To the maximum extent permitted by law, Atelier & Co. shall not be liable for any indirect, incidental, or consequential damages arising from your use of our website or your reliance on information presented therein.</p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-foreground mb-4">7. Governing Law</h2>
            <p>These Terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts of Mumbai, Maharashtra.</p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-foreground mb-4">8. Contact</h2>
            <p>For questions about these Terms, contact legal@atelierco.in or write to us at: Atelier & Co., 14 Linking Road, Bandra West, Mumbai 400050.</p>
          </section>
        </div>
      </div>
    </Layout>
  );
}
