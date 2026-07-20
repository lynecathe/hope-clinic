import { FiHeart } from "react-icons/fi";

export default function Brand({ compact = false }) {
  return (
    <div className={compact ? "brand brand--compact" : "brand"}>
      <div className="brand__logo"><FiHeart /></div>
      <div>
        <strong>Hope Clinic</strong>
        <span>Suivi prénatal · RDC</span>
      </div>
    </div>
  );
}
