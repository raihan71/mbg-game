import { School } from "lucide-react";
import { useLocale } from "../locale-provider";

export default function Schoolhouse({ name, compact = false }) {
  const { locale } = useLocale();
  return (
    <div
      className={`schoolhouse ${compact ? "schoolhouse-compact" : ""}`}
      aria-hidden="true"
    >
      <div className="school-sun" />
      <div className="school-building">
        <div className="school-roof" />
        <span className="school-sign">
          <School /> {name || (locale === "id" ? "SEKOLAH" : "SCHOOL")}
        </span>
        <div className="school-windows">
          <i />
          <i />
          <b />
          <i />
          <i />
        </div>
      </div>
      <div className="school-lawn" />
    </div>
  );
}
