export const CONTACT_EMAIL = "oleksandra.tymchuk.legaoffice@gmail.com";
export const CONTACT_EMAIL_HREF = `mailto:${CONTACT_EMAIL}`;

/**
 * Renders the (very long) contact email so it wraps at readable points
 * instead of overflowing or breaking mid-word:
 * it stays on one line when there is room, and otherwise breaks
 * after the name parts or before "@gmail.com".
 */
export function ContactEmail({ className }: { className?: string }) {
  return (
    <span
      className={`[overflow-wrap:anywhere] ${className ?? ""}`}
      title={CONTACT_EMAIL}
    >
      oleksandra.
      <wbr />
      tymchuk.
      <wbr />
      legaoffice
      <wbr />
      @gmail.com
    </span>
  );
}
