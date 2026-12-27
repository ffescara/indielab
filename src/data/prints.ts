export type PrintDetails = {
  title?: string;
  description?: string;
  /** For example "PETG". */
  material?: string;
  /** For example "120 × 80 × 40 mm". */
  size?: string;
};

/**
 * Optional details, keyed by file name in src/assets/prints/. Every photo in that
 * folder is shown; without an entry here its title comes from the file name.
 *
 * 'sensor-housing.jpg': { title: 'Sensor housing', material: 'PETG', size: '120 × 80 × 40 mm' },
 */
const details: Record<string, PrintDetails> = {
  '01-planetary-gear-set.webp': { description: 'Herringbone teeth that mesh without extra hardware to hold them in line.' },
  '02-electronics-enclosure.webp': { description: 'Vented case with screw posts, a cable cut-out, and a separate lid.' },
  '03-reinforced-bracket.webp': { description: 'Mounting bracket with side ribs and through holes.' },
  '04-fluted-vase.webp': { description: 'Twisted, thin-walled form with visible layer lines.' },
  '05-honeycomb-organiser.webp': { description: 'Desk organiser made of hexagonal cells at different heights.' },
  '06-lattice-sphere.webp': { description: 'Open lattice with a loose ball trapped inside.' },
};

export type Print = PrintDetails & { file: string; src: string; thumb: string; title: string };

const photos = import.meta.glob<string>('../assets/prints/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
});

function titleFromFile(file: string) {
  const name = file.replace(/\.[^.]+$/, '').replace(/^\d+[-_ ]+/, '').replace(/[-_]+/g, ' ');
  return name.charAt(0).toUpperCase() + name.slice(1);
}

/** Rendered stand-ins, not real prints. Shown only until the first real photo is added. */
const sampleRenders = import.meta.glob<string>('../assets/prints/samples/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

/** Smaller, softened copies: scaling the originals down in the browser turns their fine layer lines into moiré. */
const sampleThumbs = import.meta.glob<string>('../assets/prints/samples/thumbs/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

/** Sorted by file name, so a "01-" prefix sets the order. */
function toPrints(files: Record<string, string>): Print[] {
  return Object.entries(files)
    .map(([path, src]) => {
      const file = path.slice(path.lastIndexOf('/') + 1);
      const thumb = sampleThumbs[`../assets/prints/samples/thumbs/${file}`] ?? src;
      return { title: titleFromFile(file), ...details[file], file, src, thumb };
    })
    .sort((a, b) => a.file.localeCompare(b.file, 'en', { numeric: true }));
}

export const showingSamples = Object.keys(photos).length === 0;
export const prints = toPrints(showingSamples ? sampleRenders : photos);
