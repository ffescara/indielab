export const BOOKING_PATH = 'ffescara';
export const BOOKING_URL = `https://cal.com/${BOOKING_PATH}`;

const EMBED_SRC = 'https://app.cal.com/embed/embed.js';
const LOAD_TIMEOUT_MS = 8000;

type CalApi = {
  (...args: unknown[]): void;
  q: unknown[];
  ns: Record<string, unknown>;
  loaded?: boolean;
};

declare global {
  interface Window {
    Cal?: CalApi;
  }
}

let embedPromise: Promise<CalApi> | undefined;

/** Loads the Cal.com embed once, on demand, so it never costs visitors who don't book. */
export function loadBooking(): Promise<CalApi> {
  embedPromise ??= new Promise<CalApi>((resolve, reject) => {
    // Cal's script expects this command queue to exist before it runs.
    const cal: CalApi =
      window.Cal ??
      Object.assign((...args: unknown[]) => void cal.q.push(args), { q: [] as unknown[], ns: {}, loaded: true });
    window.Cal = cal;

    const script = document.createElement('script');
    const fail = () => {
      window.clearTimeout(timer);
      script.remove();
      embedPromise = undefined;
      reject(new Error('Cal.com embed failed to load'));
    };
    const timer = window.setTimeout(fail, LOAD_TIMEOUT_MS);

    script.src = EMBED_SRC;
    script.async = true;
    script.onerror = fail;
    script.onload = () => {
      window.clearTimeout(timer);
      cal('init', { origin: 'https://cal.com' });
      resolve(cal);
    };
    document.head.appendChild(script);
  });
  return embedPromise;
}

export async function openBooking() {
  try {
    const cal = await loadBooking();
    const theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    cal('modal', { calLink: BOOKING_PATH, config: { theme } });
  } catch {
    // Blocked or offline embed: the hosted booking page still works.
    window.location.assign(BOOKING_URL);
  }
}
