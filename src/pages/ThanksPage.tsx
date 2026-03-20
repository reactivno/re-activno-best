import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const letterVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.5 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

const AnimatedWord = ({ text, startIndex = 0 }: { text: string; startIndex?: number }) => (
  <span className="inline-block">
    {text.split("").map((char, i) => (
      <motion.span
        key={i}
        custom={startIndex + i}
        variants={letterVariants}
        initial="hidden"
        animate="visible"
        className="inline-block"
        style={{ minWidth: char === " " ? "0.3em" : undefined }}
      >
        {char === " " ? "\u00A0" : char}
      </motion.span>
    ))}
  </span>
);

const ThanksPage = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col overflow-hidden">
      <SiteHeader variant="subpage" />

      <main className="flex-1 flex flex-col items-center justify-center relative px-4 pt-24 pb-16">
        {/* Background cinematic gradient */}
        <motion.div
          className="absolute inset-0 z-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 40%, hsl(var(--primary) / 0.12) 0%, transparent 70%)",
          }}
        />

        {/* Subtle moving light streak */}
        <motion.div
          className="absolute top-1/3 left-0 w-full h-px z-0"
          style={{
            background: "linear-gradient(90deg, transparent, hsl(var(--primary) / 0.3), transparent)",
          }}
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ duration: 3, delay: 1.5, ease: "easeInOut" }}
        />

        <div className="relative z-10 text-center max-w-3xl mx-auto">
          {/* Main heading */}
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-none mb-8">
            <AnimatedWord text="Спасибо." />
          </h1>

          {/* Subtext appearing letter by letter */}
          <motion.p
            className="text-muted-foreground text-lg sm:text-xl md:text-2xl leading-relaxed max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 0.8, ease: "easeOut" }}
          >
            Мы уже обсуждаем ваш проект.{" "}
            <motion.span
              className="text-primary"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.8, duration: 0.6 }}
            >
              Ну почти.
            </motion.span>
          </motion.p>

          {/* Secondary message */}
          <motion.p
            className="text-muted-foreground/60 text-sm md:text-base mt-4 max-w-md mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.4, duration: 0.8 }}
          >
            Наш менеджер свяжется с вами сегодня — быстрее, чем остынет ваш кофе.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 4, duration: 0.6 }}
            className="mt-12"
          >
            <Link
              to="/"
              className="btn-primary inline-flex items-center gap-2 text-base"
            >
              ← На главную
            </Link>
          </motion.div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
};

export default ThanksPage;
