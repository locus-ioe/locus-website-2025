import { useEffect, useState } from "react";
import FlipClockCountdown from "@leenguyen/react-flip-clock-countdown";
import "@leenguyen/react-flip-clock-countdown/dist/index.css";
import resolveConfig from "tailwindcss/resolveConfig";
import tailwindConfig from "../../../tailwind.config.js";

const EVENT_DATE = "2027-02-04T10:00:00+05:45";

const { screens } = resolveConfig(tailwindConfig).theme;

function getScreenSize() {
  const width = window.innerWidth;
  if (width > parseInt(screens.md, 10)) return "lg";
  if (width > parseInt(screens.sm, 10)) return "md";
  if (width > 480) return "sm";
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
  xs: { width: 30, height: 50, fontSize: 20, separator: 3 },
  sm: { width: 40, height: 50, fontSize: 24, separator: 3 },
  md: { width: 60, height: 80, fontSize: 45, separator: 4 },
  lg: { width: 80, height: 100, fontSize: 50, separator: 6 },
};

const color = "hsl(var(--primary))";

export default function CountDown({ to }) {
  const { separator, ...digit } = SIZES[useScreenSize()];
  
  const target = Number.isNaN(new Date(to).getTime()) ? EVENT_DATE : to;

  return (
    <FlipClockCountdown
      to={target}
      labels={["DAYS", "HOURS", "MINUTES", "SECONDS"]}
      labelStyle={{
        fontSize: 14,
        fontWeight: 800,
        textTransform: "uppercase",
        fontFamily: "Arial, sans-serif",
        color,
      }}
      digitBlockStyle={{ ...digit, color }}
      separatorStyle={{ color, size: separator }}
      dividerStyle={{ color: "#3b3b3b", size: "1px" }}
      className="w-full justify-center"
      duration={0.7}
      hideOnComplete={false}
    />
  );
}