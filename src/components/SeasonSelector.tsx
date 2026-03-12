"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { FiTv } from "react-icons/fi";

interface SeasonInfo {
  season_number: number;
  name: string;
  episode_count: number;
}
interface Props {
  seasons: SeasonInfo[];
  selectedSeason: number;
}

export default function SeasonSelector({ seasons, selectedSeason }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  return (
    <div className="space-y-4 mb-10">
      <div className="flex items-center gap-3 px-1">
        <div className="w-9 h-9 rounded-2xl bg-bg-elevated border border-white/5 flex items-center justify-center text-primary shadow-2xl">
          <FiTv size={16} />
        </div>
        <h4 className="text-sm font-bold text-white uppercase tracking-widest leading-none">
          تحديد الموسم
        </h4>
      </div>

      <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-4 -mx-1 px-1 scroll-smooth">
        {seasons.map((s) => (
          <motion.button
            key={s.season_number}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              const params = new URLSearchParams(searchParams);
              params.set("season", String(s.season_number));
              params.delete("episode");
              router.push(`${pathname}?${params.toString()}`);
            }}
            className={`flex flex-col items-center gap-1.5 min-w-[100px] p-3 rounded-2xl border transition-all duration-300 ${
              selectedSeason === s.season_number
                ? "bg-primary/10 border-primary shadow-lg shadow-primary/10"
                : "bg-bg-elevated/40 border-white/5 hover:bg-bg-elevated hover:border-white/10"
            }`}
          >
            <span
              className={`text-xs font-bold ${selectedSeason === s.season_number ? "text-primary" : "text-text-secondary"}`}
            >
              الموسم {s.season_number}
            </span>
            <span
              className={`text-[10px] font-semibold opacity-60 ${selectedSeason === s.season_number ? "text-primary/70" : "text-text-dim"}`}
            >
              {s.episode_count} حلقة
            </span>
            {selectedSeason === s.season_number && (
              <motion.div
                layoutId="active-season"
                className="w-1.5 h-1.5 rounded-full bg-primary mt-1"
              />
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
