import { useEffect } from "react";
import Brand from "../components/Brand";

export default function Splash({ onDone }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 1200);
    return () => clearTimeout(timer);
  }, [onDone]);

  return <div className="splash-screen"><Brand /><div className="splash-loader"><span /></div></div>;
}
