import Layout from "@/components/layout/Layout";

export default function PrivacyPage() {
  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4 py-20">
        <div className="mb-14">
          <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-4">Legal</p>
          <h1 className="font-serif text-5xl">Privacy Policy</h1>
          <p className="text-muted-foreground mt-4">Last updated: November 2024</p>
        </div>
        <div className="prose prose-sm dark:prose-invert max-w-none space-y-8 text-muted-foreground">
          <section>
            <h2 className="font-serif text-2xl text-foreground mb-4">1. Information We Collect</h2>
            <p>When you visit Atelier & Co. ("we," "us," or "our"), we collect information that you voluntarily provide to us through our inquiry forms, WhatsApp interactions, and showroom visits. This includes your name, contact details, and product preferences.</p>
            <p>We also automatically collect certain technical information when you visit our website, including your IP address, browser type, device information, and browsing behaviour on our site. This is collected via standard web server logs and analytics tools.</p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-foreground mb-4">2. How We Use Your Information</h2>
            <p>We use the information we collect to: respond to your product inquiries and questions; process and arrange delivery of purchases; send you information about new collections and events (only with your consent); improve our website and service; and comply with our legal obligations.</p>
            <p>We do not sell your personal information to third parties. We do not share your data with marketing companies or data brokers.</p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-foreground mb-4">3. WhatsApp Communications</h2>
            <p>Our primary customer communication channel is WhatsApp. When you initiate a WhatsApp conversation with us, that conversation is governed by WhatsApp's own privacy policy and terms of service. We store records of these conversations for customer service and order management purposes only.</p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-foreground mb-4">4. Cookies and Local Storage</h2>
            <p>Our website uses browser local storage to save your wishlist, comparison list, recently viewed products, location preference, and dark mode setting. This data never leaves your device and is not transmitted to our servers. You can clear this data at any time by clearing your browser's site data.</p>
            <p>We use essential cookies for website functionality. We do not use advertising or tracking cookies.</p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-foreground mb-4">5. Data Security</h2>
            <p>We implement industry-standard security measures to protect your personal information. However, no method of electronic transmission or storage is 100% secure. We cannot guarantee absolute security of your data.</p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-foreground mb-4">6. Your Rights</h2>
            <p>Under applicable Indian data protection law, you have the right to access, correct, or delete your personal information that we hold. You also have the right to withdraw consent for marketing communications at any time. To exercise these rights, contact us at privacy@atelierco.in or via WhatsApp.</p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-foreground mb-4">7. Contact</h2>
            <p>For privacy-related queries, contact our Privacy Officer at privacy@atelierco.in or at our registered address: Atelier & Co., 14 Linking Road, Bandra West, Mumbai 400050.</p>
          </section>
        </div>
      </div>
    </Layout>
  );
}
