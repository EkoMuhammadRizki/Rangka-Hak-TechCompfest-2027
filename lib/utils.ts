import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Ukuran font kustom harus dikenali, kalau tidak `text-btn` dianggap warna
// dan menghapus warna teks tombol.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        { text: ["caption", "btn", "display-sm", "display-md", "display-lg", "display-xl"] },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
