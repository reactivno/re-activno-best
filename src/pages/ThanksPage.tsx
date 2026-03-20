import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const ThanksPage = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="text-[8rem] md:text-[12rem] leading-none select-none"
      >
        🤪
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="heading-lg mt-6"
      >
        Спасибо!
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="text-muted-foreground text-lg md:text-xl max-w-md mt-4"
      >
        Мы получили ваш запрос. Наш менеджер свяжется с вами сегодня в ближайшее время.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-8"
      >
        <Link to="/" className="btn-primary inline-flex items-center gap-2">
          ← На главную
        </Link>
      </motion.div>
    </div>
  );
};

export default ThanksPage;
