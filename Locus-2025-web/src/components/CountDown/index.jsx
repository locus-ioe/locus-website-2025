import { useEffect, useState } from "react";
import FlipClockCountdown from "@leenguyen/react-flip-clock-countdown";
import "@leenguyen/react-flip-clock-countdown/dist/index.css";
import resolveConfig from "tailwindcss/resolveConfig";
import tailwindConfig from "../../../tailwind.config.js";

const EVENT_DATE = "2027-02-04T10:00:00+05:45";

const { screens } = resolveConfig(tailwindConfig).theme;

function getScreenSize() {
  const width = window.innerWidth;
  if (width >= parseInt(screens.xl, 10)) return "xl";
  if (width >= parseInt(screens.lg, 10)) return "lg";
  if (width >= parseInt(screens.md, 10)) return "md";
  if (width >= parseInt(screens.sm, 10)) return "sm";
  return "xs";
}

function useScreenSize() {
  const [screen, setScreen] = useState(getScreenSize);

  useEffect(() => {
    const handleResize = () => setScreen(getScreenSize());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return screen;
}

const SIZES = {
  xs: { width: 24, height: 42, fontSize: 18, separator: 2, labelFontSize: 8, clockSpacing: 2, digitSpacing: 2 },
  sm: { width: 34, height: 55, fontSize: 26, separator: 3, labelFontSize: 11, clockSpacing: 5, digitSpacing: 3 },
  md: { width: 48, height: 72, fontSize: 40, separator: 4, labelFontSize: 12, clockSpacing: 5, digitSpacing: 3 },
  lg: { width: 64, height: 86, fontSize: 46, separator: 5, labelFontSize: 13, clockSpacing: 7, digitSpacing: 3 },
  xl: { width: 76, height: 100, fontSize: 52, separator: 6, labelFontSize: 14, clockSpacing: 8, digitSpacing: 4 },
};

const color = "hsl(var(--primary))";

export default function CountDown({ to }) {
  const { separator, labelFontSize, clockSpacing, digitSpacing, ...digit } = SIZES[useScreenSize()];
  const target = Number.isNaN(new Date(to).getTime()) ? EVENT_DATE : to;
  const [isComplete, setIsComplete] = useState(() => new Date(target).getTime() <= Date.now());

  useEffect(() => {
    setIsComplete(new Date(target).getTime() <= Date.now());
  }, [target]);

  if (isComplete) {
    return (
      <div className="w-full text-center" role="status" aria-live="polite">
        <p className="text-lg sm:text-2xl md:text-3xl font-bold tracking-wide text-[#df7fe6]">
          LOCUS 2027 IS LIVE
        </p>
      </div>
    );
  }

  return (
    <FlipClockCountdown
      to={target}
      labels={["DAYS", "HOURS", "MINUTES", "SECONDS"]}
      labelStyle={{
        fontSize: labelFontSize,
        fontWeight: 800,
        textTransform: "uppercase",
        fontFamily: "Arial, sans-serif",
        color,
      }}
      digitBlockStyle={{ ...digit, color }}
      separatorStyle={{ color, size: separator }}
      dividerStyle={{ color: "#3b3b3b", height: "1px" }}
      spacing={{ clock: clockSpacing, digitBlock: digitSpacing }}
      className="w-full max-w-full justify-center"
      duration={0.7}
      onComplete={() => setIsComplete(true)}
      hideOnComplete={false}
    />
  );
}
