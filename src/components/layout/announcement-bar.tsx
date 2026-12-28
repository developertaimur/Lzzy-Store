import { ANNOUNCEMENT, ANNOUNCEMENT_SHORT } from "@/config/site";

/** Thin Graphite strip above the header, white text. Same in both themes. */
export function AnnouncementBar() {
  return (
    <div className="bg-charcoal text-white">
      <p className="container-page flex min-h-9 items-center justify-center py-2 text-center text-xs font-semibold tracking-wide text-white sm:text-sm">
        <span className="sm:hidden">{ANNOUNCEMENT_SHORT}</span>
        <span className="hidden sm:inline">{ANNOUNCEMENT}</span>
      </p>
    </div>
  );
}
