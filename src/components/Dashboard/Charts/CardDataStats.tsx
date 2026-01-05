import React, { ReactNode } from "react";
import { LevelUp } from "../icon/icon";

interface CardDataStatsProps {
  title: string;
  total: string;
  rate: string;
  levelUp?: boolean;
  levelDown?: boolean;
  children: ReactNode;
}

const CardDataStats: React.FC<CardDataStatsProps> = ({ title, total, rate, levelUp, levelDown, children }) => {
  return (
    <div className="rounded-xl border border-stroke bg-white px-7.5 py-6 shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="flex gap-3 items-center">
        <div className="flex h-11.5 w-11.5 items-center justify-center rounded-2xl bg-[#FEEBE9] dark:bg-meta-4">{children}</div>
        <div className="text-[15px] font-semibold text-[#464646]">{title}</div>
      </div>

      <div className="my-4">
        <h4 className="text-title-md font-bold text-black dark:text-white">{total}</h4>
      </div>

      <span className={`flex items-center gap-1 text-sm font-medium ${levelUp && "text-[#464646]"} ${levelDown && "text-meta-5"} `}>
        {levelUp && <LevelUp />}
        {levelDown && <LevelUp />}
        {rate}
      </span>
    </div>
  );
};

export default CardDataStats;
