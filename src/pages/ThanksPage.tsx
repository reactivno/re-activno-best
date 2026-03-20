import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

import iconTrust from "@/assets/icon-trust.png";
import iconHonesty from "@/assets/icon-honesty.png";
import iconGoals from "@/assets/icon-goals.png";
import iconCommunication from "@/assets/icon-communication.png";
import iconSupport from "@/assets/icon-support.png";

const values = [
  { icon: iconTrust, label: "Доверие" },
  { icon: iconHonesty, label: "Честность" },
  { icon: iconGoals, label: "Общие цели" },
  { icon: iconCommunication, label: "Коммуникация" },
  { icon: iconSupport, label: "Поддержка" },
];

const ThanksPage = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SiteHeader variant="subpage" />

      <main className="flex-1 flex flex-col items-center justify-center px-4 text-center pt-24 pb-16">
        {/* Animated value icons in an arc/orbit */}
        <div className="relative w-[320px] h-[320px] md:w-[420px] md:h-[420px] mb-8">
          {/* Center glow */}
          <motion.div
            className="absolute inset-0 m-auto w-24 h-24 md:w-32 md:h-32 rounded-full"
            style={{
              background: "radial-gradient(circle, hsl(28 100% 50% / 0.3) 0%, transparent 70%)",
            }}
            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Orbiting icons */}
          {values.map((v, i) => {
            const angle = (i * 360) / values.length - 90;
            const rad = (angle * Math.PI) / 180;
            const radius = 42; // % from center
            const x = 50 + radius * Math.cos(rad);
            const y = 50 + radius * Math.sin(rad);

            return (
              <motion.div
                key={v.label}
                className="absolute flex flex-col items-center gap-2"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  transform: "translate(-50%, -50%)",
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: 0.2 + i * 0.15,
                  type: "spring",
                  stiffness: 200,
                  damping: 15,
                }}
              >
                <motion.img
                  src={v.icon}
                  alt={v.label}
                  className="w-14 h-14 md:w-20 md:h-20 drop-shadow-[0_0_12px_hsl(28,100%,50%,0.4)]"
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 2.5 + i * 0.3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.2,
                  }}
                />
                <span className="text-xs md:text-sm font-medium text-muted-foreground whitespace-nowrap">
                  {v.label}
                </span>
              </motion.div>
            );
          })}

          {/* Center checkmark */}
          <motion.div
            className="absolute inset-0 m-auto w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary/20 flex items-center justify-center backdrop-blur-sm border border-primary/30"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1, type: "spring", stiffness: 180, damping: 12 }}
          >
            <svg className="w-8 h-8 md:w-10 md:h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </motion.div>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="heading-lg"
        >
          Спасибо!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-muted-foreground text-lg md:text-xl max-w-md mt-4"
        >
          Мы получили ваш запрос. Наш менеджер свяжется с вами сегодня в ближайшее время.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="mt-8"
        >
          <Link to="/" className="btn-primary inline-flex items-center gap-2">
            ← На главную
          </Link>
        </motion.div>
      </main>

      <SiteFooter />
    </div>
  );
};

export default ThanksPage;
