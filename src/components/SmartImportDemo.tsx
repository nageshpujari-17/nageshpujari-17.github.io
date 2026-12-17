import { useState } from 'react';

/** Made-up lease data: what is written on the page, and what the import reads from it. */
const fields = [
  { id: 'tenant', german: 'Mieter', written: 'Jonas Weber', label: 'Tenant', extracted: 'Jonas Weber' },
  { id: 'unit', german: 'Wohnung', written: '2. OG links', label: 'Unit', extracted: '2. OG links' },
  { id: 'rent', german: 'Kaltmiete', written: '740,– €', label: 'Base rent', extracted: '740.00 EUR' },
  { id: 'iban', german: 'IBAN', written: 'DE00 1234 5678 …', label: 'IBAN', extracted: 'DE0012345678…' },
  { id: 'bic', german: 'BIC', written: '', label: 'BIC', extracted: 'null, left blank on the page' },
  {
    id: 'signature',
    german: 'Unterschrift',
    written: 'J. Weber',
    label: 'Signature',
    extracted: 'Cropped for reuse in lease PDFs',
  },
];

/** Selecting an extracted field highlights where it came from on the lease. */
export function SmartImportDemo() {
  const [active, setActive] = useState('tenant');

  return (
    <div className="demo">
      <div className="lease" aria-hidden="true">
        <p>Mietvertrag</p>
        {fields.map(({ id, german, written }) => (
          <div className="ln" key={id}>
            <span>{german}</span>
            <span className={id === active ? 'hand on' : 'hand'} onPointerEnter={() => setActive(id)}>
              {written}
            </span>
          </div>
        ))}
      </div>
      <div className="out" role="group" aria-label="Extracted fields">
        {fields.map(({ id, label, extracted }) => (
          <button
            key={id}
            type="button"
            className={id === active ? 'on' : undefined}
            aria-pressed={id === active}
            onPointerEnter={() => setActive(id)}
            onFocus={() => setActive(id)}
            onClick={() => setActive(id)}
          >
            <span>{label}</span>
            <span>{extracted}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
