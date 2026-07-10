import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { motion } from "framer-motion";

export default function SeoAgroMachineryPage() {
  return (
    <div className="page-wrapper">
      <SiteHeader variant="subpage" />
      <main className="min-h-screen flex items-center justify-center px-6 py-32">
        <div className="max-w-3xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            SEO для производителей сельскохозяйственной техники и запчастей
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-xl text-offwhite/70 mb-8"
          >
            Раздел в разработке. Скоро здесь появятся кейсы, калькулятор потенциала и стратегия продвижения.
          </motion.p>
          <motion.a
            href="/"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="btn-primary inline-block"
          >
            Вернуться на главную
          </motion.a>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
