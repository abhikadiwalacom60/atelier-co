import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";

export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink("Hello! I'd like to learn more about Atelier & Co. and your furniture collections.")}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-20 right-4 md:bottom-8 md:right-6 z-50"
      aria-label="Contact us on WhatsApp"
      data-testid="link-floating-whatsapp"
    >
      <motion.div
        className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-xl text-white"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <MessageCircle className="w-6 h-6" />
      </motion.div>
    </a>
  );
}
