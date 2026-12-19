import Image from "next/image";
import {
  AudioLines, CalendarDays, CheckCheck, ChefHat, Heart, MessageCircle, ShoppingBag,
  Sparkles, Star, Waves,
} from "lucide-react";
import { projectInfo, type Lang, type ProjectId } from "@/content";
import "./project-art.css";

const marks = { shihab: ChefHat, postwave: Waves, moeen: MessageCircle, electronex: AudioLines };

// Illustrative examples, not product screenshots. The adjacent text describes each workflow.
export function ProjectArt({ id, lang }: { id: ProjectId; lang: Lang }) {
  const ar = lang === "ar";
  const Mark = marks[id];
  return (
    <div aria-hidden className={`art ${id}`}>
      <div className="wordmark" dir="ltr"><Mark />{projectInfo[id].name}</div>
      {id === "moeen" ? (
        <div className="conversation">
          <div>{ar ? "متى تفتحون؟" : "What time do you open?"}</div>
          <div>{ar ? "نفتح كل يوم الساعة ٩ صباحًا." : "We open at 9 am every day."} <CheckCheck /></div>
        </div>
      ) : (
        <div className="preview">
          <div className="preview-bar">
            {id === "shihab" && <><ChefHat />{ar ? "إضافة صنف" : "New menu item"}</>}
            {id === "postwave" && <><Waves />{ar ? "معاينة المنشور" : "Post preview"}</>}
            {id === "electronex" && <><ShoppingBag />{ar ? "الإلكترونيات" : "Electronics"}</>}
          </div>
          <Image src={`/${id}.webp`} width={640} height={500} alt="" unoptimized />
          {id === "shihab" && <strong>{ar ? "برجر كلاسيك" : "Classic cheeseburger"}</strong>}
          {id === "postwave" && <strong><Heart /> <MessageCircle /></strong>}
          {id === "electronex" && <strong>{ar ? "سماعات لاسلكية" : "Wireless headphones"}</strong>}
        </div>
      )}
      {id === "shihab" && (
        <div className="float">
          <strong><Sparkles />{ar ? "وصف مقترح" : "AI description"}</strong>
          {ar ? "برجر لحم مع جبنة شيدر ذائبة وخس طازج." : "Beef patty with melted cheddar and crisp lettuce."}
        </div>
      )}
      {id === "postwave" && (
        <div className="float">
          <strong><CalendarDays />{ar ? "جدولة المنشور" : "Schedule post"}</strong>
          <div className="week" dir="ltr">{[12, 13, 14, 15, 16].map(n => <span key={n}>{n}</span>)}</div>
        </div>
      )}
      {id === "electronex" && (
        <div className="float">
          <strong>{ar ? "تقييم المنتج" : "Product rating"}</strong>
          {[1, 2, 3, 4, 5].map(n => <Star key={n} fill="currentColor" />)}
        </div>
      )}
    </div>
  );
}
