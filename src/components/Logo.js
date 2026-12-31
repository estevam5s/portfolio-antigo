import { motion } from "framer-motion";
import Link from "next/link";

const MotionLink = motion(Link);

/** O E do portfólio: as duas aberturas da letra são projetos na parede. */
export default function Logo() {
  return (
    <div className="flex flex-col items-center justify-center mt-2">
      <MotionLink href="/" aria-label="Página inicial" whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.97 }} className="block rounded-2xl">
        <svg viewBox="0 0 256 256" className="h-16 w-16 text-dark dark:text-light" aria-hidden="true">
          <path fill="currentColor" d="M50 36H220V66H72V113H220V143H72V190H220V220H50A14 14 0 0 1 36 206V50A14 14 0 0 1 50 36Z" />
          <path fill="#C2358F" d="M84 77H220V102H84ZM84 154H156V179H84Z" />
        </svg>
      </MotionLink>
    </div>
  );
}
