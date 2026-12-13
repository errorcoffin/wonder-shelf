import { logoMarkup } from "./markup";
import "./logo.css";

/** Almost Six logo stage (from sibling repo `src/logo`, not logo-br). */
export function AlmostSixLogo() {
  return (
    <div
      className="almost-six-logo h-full w-full"
      // Static SVG/HTML copied from the logo source; no user input.
      dangerouslySetInnerHTML={{ __html: logoMarkup }}
    />
  );
}
