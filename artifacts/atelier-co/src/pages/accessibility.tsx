import Layout from "@/components/layout/Layout";

export default function AccessibilityPage() {
  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4 py-20">
        <div className="mb-14">
          <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-4">Legal</p>
          <h1 className="font-serif text-5xl">Accessibility Statement</h1>
          <p className="text-muted-foreground mt-4">Last updated: November 2024</p>
        </div>
        <div className="prose prose-sm dark:prose-invert max-w-none space-y-8 text-muted-foreground">
          <section>
            <h2 className="font-serif text-2xl text-foreground mb-4">Our Commitment</h2>
            <p>Atelier & Co. is committed to ensuring that our website is accessible to people with disabilities. We believe that beautiful design and accessible design are not in conflict — they are the same thing, approached with sufficient care.</p>
            <p>We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standard.</p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-foreground mb-4">Measures We Have Taken</h2>
            <ul className="space-y-2">
              {[
                "All images include descriptive alt text",
                "Colour contrast meets WCAG AA minimum ratios throughout",
                "All interactive elements are keyboard accessible with visible focus indicators",
                "A skip-to-content link is provided at the top of each page",
                "ARIA labels are applied to icon buttons, badge counts, and interactive elements",
                "Semantic HTML is used throughout: nav, main, section, article, aside, footer",
                "Dark mode is supported with system preference detection and manual override",
                "Fonts are resizable without loss of content or functionality",
                "Forms include descriptive labels and clear error messages",
                "Video and animated content respects the prefers-reduced-motion media query",
              ].map(item => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-1 h-1 rounded-full bg-primary mt-2 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-foreground mb-4">Known Limitations</h2>
            <p>We are aware of the following limitations and are working to address them:</p>
            <ul className="space-y-2">
              {[
                "Some older product photography may have insufficient alt text descriptions — we are reviewing and updating these systematically",
                "The 360-degree product viewer is not yet fully screen-reader compatible — we are working with our vendor on an accessible alternative",
                "WhatsApp, our primary transaction channel, has its own accessibility features that are beyond our direct control",
              ].map(item => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-1 h-1 rounded-full bg-border mt-2 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-foreground mb-4">Feedback and Contact</h2>
            <p>If you encounter any accessibility barriers on our website, or if you have feedback on how we could improve, please contact us:</p>
            <ul className="mt-4 space-y-1">
              <li>Email: accessibility@atelierco.in</li>
              <li>Phone: +91 99999 00000</li>
              <li>Post: Atelier & Co., 14 Linking Road, Bandra West, Mumbai 400050</li>
            </ul>
            <p className="mt-4">We aim to respond to all accessibility-related feedback within 3 business days.</p>
          </section>
        </div>
      </div>
    </Layout>
  );
}
