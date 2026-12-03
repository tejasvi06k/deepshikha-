import Image from "next/image";
import { getCopy, photos, type Lang, type PhotoId } from "@/content/site";

/**
 * One web-safe internship photo (children's faces blurred; metadata stripped on build).
 * Alt text describes the activity; children are never named or described.
 */
export default function JourneyPhoto({
  id,
  lang,
  priority = false,
  single = false,
}: {
  id: string;
  lang: Lang;
  priority?: boolean;
  /** the only photo in its card: keep tall (portrait) photos from becoming huge */
  single?: boolean;
}) {
  const meta = photos[id as PhotoId];
  if (!meta) return null;
  const t = getCopy(lang);
  const c = t.photos[id];
  const date = new Date(`${meta.date}T00:00:00`).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  return (
    <figure
      className={`overflow-hidden rounded-3xl border border-line bg-white ${single && meta.height > meta.width ? "max-w-sm" : ""}`}
    >
      <div className="relative">
        <Image
          src={meta.src}
          width={meta.width}
          height={meta.height}
          alt={c?.alt ?? ""}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
          priority={priority}
          className="h-auto w-full"
        />
        {c?.intern && (
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-forest shadow-sm">
            {t.journey.internLabel}
          </span>
        )}
      </div>
      <figcaption className="px-4 py-3 text-sm leading-snug text-muted">
        <span className="font-semibold text-ink">{c?.caption}</span>
        <span className="block text-[13px]">{date}</span>
      </figcaption>
    </figure>
  );
}
