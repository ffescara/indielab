import { prints, showingSamples } from '../data/prints';

export type Visual = 'monitoring' | 'vending' | 'prototype' | 'ledger';

const rupiah = (amount: number) => `Rp${amount.toLocaleString('id-ID')}`;

const transactions = [
  { type: 'Cash withdrawal', amount: 500_000, fee: 5_000 },
  { type: 'Bank transfer', amount: 1_200_000, fee: 6_500 },
  { type: 'Cash deposit', amount: 750_000, fee: 5_000 },
  { type: 'Electricity token', amount: 100_000, fee: 3_000 },
];

/** Share of each slot still in stock, row by row. */
const slots = [
  { id: 'A1', stock: 90 }, { id: 'A2', stock: 60 }, { id: 'A3', stock: 75 },
  { id: 'B1', stock: 45 }, { id: 'B2', stock: 12 }, { id: 'B3', stock: 80 },
  { id: 'C1', stock: 70 }, { id: 'C2', stock: 95 }, { id: 'C3', stock: 55 },
];

function Ledger() {
  return (
    <div className="mock mock-ledger">
      <p className="mock-title">Today’s transactions</p>
      <table>
        <tbody>
          {transactions.map(({ type, amount, fee }) => (
            <tr key={type}><td>{type}</td><td>{rupiah(amount)}</td><td>+{rupiah(fee)}</td></tr>
          ))}
        </tbody>
      </table>
      <p className="mock-total"><span>Fees earned</span><strong>{rupiah(transactions.reduce((sum, { fee }) => sum + fee, 0))}</strong></p>
    </div>
  );
}

function Monitoring() {
  return (
    <div className="mock mock-monitor">
      <p className="mock-title">Motor 3, bearing temperature</p>
      <svg viewBox="0 0 400 190">
        <path className="chart-rule" d="M0 30 H400 M0 90 H400 M0 150 H400" />
        <path className="chart-limit" d="M0 62 H400" />
        <text x="0" y="52">Limit 80 °C</text>
        <path className="chart-line" d="M0 142 C30 136 44 146 72 138 S118 128 146 134 188 122 214 116 246 100 268 84 290 68 301 62" />
        <path className="chart-line chart-line-after" d="M301 62 C322 48 338 40 352 52 S382 92 400 104" />
        <circle cx="301" cy="62" r="7" />
        <text x="0" y="182">08:00</text>
        <text x="400" y="182" textAnchor="end">10:00</text>
      </svg>
      <p className="mock-alert">Alert sent to the technician at 09:30</p>
    </div>
  );
}

function Vending() {
  return (
    <div className="mock mock-vending">
      <ul className="slots">
        {slots.map(({ id, stock }) => (
          <li key={id} className={stock < 20 ? 'is-low' : undefined}>
            <span>{id}</span>
            <i><b style={{ width: `${stock}%` }} /></i>
          </li>
        ))}
      </ul>
      <dl>
        <div><dt>Machine</dt><dd>Online</dd></div>
        <div><dt>Cashless</dt><dd>Ready</dd></div>
        <div className="is-low"><dt>Slot B2</dt><dd>Refill soon</dd></div>
      </dl>
    </div>
  );
}

/** A printed part from the gallery, labelled while the gallery only has sample renders. */
export function PrintImage({ index }: { index: number }) {
  const print = prints[index] ?? prints[0];
  return (
    <div className="print-image">
      <img src={print.src} alt={print.title} width="1600" height="1200" loading="lazy" decoding="async" />
      {showingSamples && <span className="print-tag">Sample render</span>}
    </div>
  );
}

const mocks = { ledger: Ledger, monitoring: Monitoring, vending: Vending };

export default function ProjectVisual({ visual }: { visual: Visual }) {
  if (visual === 'prototype') return <div className="project-visual project-visual-photo"><PrintImage index={1} /></div>;
  const Mock = mocks[visual];
  return (
    <div className="project-visual">
      <div aria-hidden="true"><Mock /></div>
      <p className="visual-note">Illustration with sample data</p>
    </div>
  );
}
