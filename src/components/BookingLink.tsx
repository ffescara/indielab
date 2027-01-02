import { useState, type MouseEvent, type ReactNode } from 'react';
import { BOOKING_URL, loadBooking, openBooking } from '../lib/booking';
import Spinner from './Spinner';

type BookingLinkProps = {
  children: ReactNode;
  className?: string;
  onOpen?: () => void;
};

const preload = () => {
  loadBooking().catch(() => {});
};

/** A real link to the Cal.com page that opens the booking popup on a plain click. */
export default function BookingLink({ children, className, onOpen }: BookingLinkProps) {
  const [busy, setBusy] = useState(false);

  const handleClick = async (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (busy) return;
    onOpen?.();
    setBusy(true);
    await openBooking();
    setBusy(false);
  };

  return (
    <a
      className={className}
      href={BOOKING_URL}
      onClick={handleClick}
      onPointerEnter={preload}
      onFocus={preload}
      aria-haspopup="dialog"
      aria-busy={busy || undefined}
    >
      <span className="booking-label">{children}</span>
      {busy && <Spinner />}
    </a>
  );
}
