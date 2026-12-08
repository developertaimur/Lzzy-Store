/**
 * Runs before first paint (inline in <head>) so the correct theme class is on <html>
 * immediately: no flash of the wrong theme. Stored choice wins; otherwise follow the system.
 * WordPress: print the same snippet in header.php via wp_head (priority 1).
 */
export const THEME_STORAGE_KEY = "lzzy-theme";

const script = `(function(){try{var k="${THEME_STORAGE_KEY}";var s=localStorage.getItem(k);var d=s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;var r=document.documentElement;if(d){r.classList.add("dark")}else{r.classList.remove("dark")}}catch(e){}})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
