import type { ReactNode } from 'react';

/** Illustrations for the project cards, drawn on a 320 x 150 canvas. */
export const projectArt = {
  propertyPortal: (
    <>
      <path className="s" d="M84 122V66l38-32 38 32v56zM112 122V94h20v28" />
      <path className="h" d="M186 28h46l14 14v84h-60z" />
      <path d="M198 54h34M198 66h34M198 78h22" stroke="var(--bg)" strokeWidth="3" strokeLinecap="round" />
      <rect className="f" x="194" y="90" width="44" height="26" rx="4" />
      <path
        className="k"
        d="M200 108c6-16 10-10 9-3s6-9 9-6 0 8 4 5 5-3 9-3"
        style={{ fill: 'none', stroke: '#07101f', strokeWidth: '2.500', strokeLinecap: 'round' }}
      />
    </>
  ),
  lavanSchool: (
    <>
      <path className="s" d="M76 34h52v84H76zM88 52h28M88 66h28M88 80h18" />
      <path className="s" strokeDasharray="2 8" d="M138 76h34" />
      <path className="f" d="M214 32l10 32 32 10-32 10-10 32-10-32-32-10 32-10z" />
      <path className="h" d="M250 26l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" />
    </>
  ),
  debtPlatform: (
    <>
      <rect className="s" x="80" y="30" width="160" height="92" rx="8" />
      <path className="s" d="M80 52h160" />
      <rect className="f" x="94" y="64" width="26" height="46" rx="3" />
      <path className="s" d="M134 70h90M134 87h66M134 104h78" />
      <circle className="h" cx="91" cy="41" r="3" />
      <circle className="h" cx="102" cy="41" r="3" />
    </>
  ),
  carpeDiem: (
    <>
      <path className="s" strokeDasharray="2 9" d="M66 112c40-60 70 20 108-26s40-30 64-26" />
      <circle className="h" cx="66" cy="112" r="6" />
      <path className="f" d="M242 22a20 20 0 0 1 20 20c0 14-20 34-20 34s-20-20-20-34a20 20 0 0 1 20-20z" />
      <circle className="k" cx="242" cy="42" r="7" />
      <path className="s" d="M140 46l14-16 14 16M147 46v14h14V46" />
    </>
  ),
  bookStore: (
    <>
      <rect className="f" x="104" y="32" width="26" height="86" rx="3" />
      <rect className="s" x="134" y="44" width="22" height="74" rx="3" />
      <rect className="h" x="160" y="26" width="18" height="92" rx="3" />
      <path className="s" d="M188 46l20-6 20 72-20 6zM84 120h156" />
    </>
  ),
  plantHouse: (
    <>
      <path className="f" d="M134 92h52l-7 34h-38z" />
      <path className="s" d="M160 92V44" />
      <path
        className="s"
        d="M160 66c-30 2-40-14-40-32 26 0 40 12 40 32zM160 54c0-20 14-32 38-32 0 20-12 34-38 32z"
      />
    </>
  ),
  ghostTours: (
    <>
      <path className="s" d="M112 124c16-26 20-58 22-98 2 40 6 72 22 98M120 102h28M126 78h16" />
      <path className="f" d="M184 118V74a22 22 0 0 1 44 0v44l-11-8-11 8-11-8z" />
      <circle className="k" cx="198" cy="74" r="3.500" />
      <circle className="k" cx="214" cy="74" r="3.500" />
    </>
  ),
  debtWebsite: (
    <>
      <circle className="s" cx="160" cy="75" r="48" />
      <ellipse className="s" cx="160" cy="75" rx="20" ry="48" />
      <path className="s" d="M112 75h96M119 50h82M119 100h82" />
      <circle className="f" cx="180" cy="50" r="9" />
      <circle className="f" cx="140" cy="100" r="9" />
    </>
  ),
  standTogether: (
    <>
      <path
        className="f"
        d="M92 32h84a8 8 0 0 1 8 8v34a8 8 0 0 1-8 8h-60l-16 14V82h-8a8 8 0 0 1-8-8V40a8 8 0 0 1 8-8z"
      />
      <path className="s" d="M198 60h30a8 8 0 0 1 8 8v32a8 8 0 0 1-8 8h-6v14l-16-14h-46a8 8 0 0 1-8-8" />
      <circle className="k" cx="114" cy="57" r="4" />
      <circle className="k" cx="134" cy="57" r="4" />
      <circle className="k" cx="154" cy="57" r="4" />
    </>
  ),
  fastFood: (
    <>
      <path className="f" d="M108 66a52 40 0 0 1 104 0z" />
      <path className="s" d="M106 80q9 10 18 0t18 0 18 0 18 0 18 0 18 0" />
      <rect className="h" x="108" y="94" width="104" height="10" rx="5" />
      <path className="s" d="M110 114h100c0 10-6 14-14 14h-72c-8 0-14-4-14-14z" />
    </>
  ),
  businessSites: (
    <>
      <rect className="s" x="72" y="26" width="122" height="96" rx="8" />
      <path className="s" d="M72 46h122M88 96h60M88 108h40" />
      <rect className="f" x="88" y="58" width="90" height="26" rx="4" />
      <rect className="h" x="206" y="54" width="42" height="72" rx="7" />
      <rect className="f" x="213" y="64" width="28" height="22" rx="3" />
    </>
  ),
  voiceId: (
    <>
      <rect className="s" x="76" y="24" width="54" height="102" rx="9" />
      <path className="s" d="M97 114h12" />
      <rect className="f" x="85" y="36" width="36" height="66" rx="3" />
      <path className="s" d="M150 66v18M164 52v46M178 34v82M192 56v38M206 44v62M220 62v26M234 70v10" />
    </>
  ),
  churn: (
    <>
      <path className="s" d="M86 24v100h152" />
      <path className="s" strokeDasharray="3 8" d="M100 112 222 34" />
      <circle className="h" cx="112" cy="58" r="6" />
      <circle className="h" cx="136" cy="42" r="6" />
      <circle className="h" cx="142" cy="68" r="6" />
      <circle className="h" cx="168" cy="38" r="6" />
      <circle className="f" cx="166" cy="98" r="8" />
      <circle className="f" cx="196" cy="78" r="8" />
      <circle className="f" cx="208" cy="106" r="8" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type ArtName = keyof typeof projectArt;
