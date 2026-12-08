import { ANNOUNCEMENT, ANNOUNCEMENT_SHORT } from "@/config/site";

/** Thin charcoal strip above the header. Same in both themes. */
export function AnnouncementBar() {
  return (
    <div className="bg-charcoal text-ivory">
      <p className="container-page flex min-h-9 items-center justify-center py-2 text-center text-xs font-medium tracking-wide text-ivory/85 sm:text-sm">
        <span className="sm:hidden">{ANNOUNCEMENT_SHORT}</span>
        <span className="hidden sm:inline">{ANNOUNCEMENT}</span>
      </p>
    </div>
  );
}
