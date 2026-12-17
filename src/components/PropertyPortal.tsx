import { portalPlatform, smartImport } from '../data/featured';
import { PointGrid } from './PointGrid';
import { SmartImportDemo } from './SmartImportDemo';

export function PropertyPortal() {
  return (
    <section className="band" id="property-portal">
      <div className="wrap">
        <div className="lead-head">
          <h2>Property Management Portal</h2>
          <div>
            <p className="role">Full-stack developer and AI engineer</p>
            <p>
              A multi-tenant platform that takes the whole tenant lifecycle off paper: onboarding, lease
              management, digital signatures, move-in and move-out protocols, and access control. I worked on
              both the full-stack platform and its AI lease import.
            </p>
          </div>
        </div>

        <div className="feature">
          <h3>AI Smart Import</h3>
          <p>
            Landlords upload photos or scans of a signed, often handwritten German lease. GPT-4o with vision
            reads it into structured data, and the landlord reviews every field before it is saved.
          </p>
        </div>
        <SmartImportDemo />
        <p className="note">
          Simplified illustration with made-up data. Select a field to see where it came from.
        </p>
        <PointGrid points={smartImport} />

        <div className="feature split">
          <div>
            <h3>Digital signatures and lease PDFs</h3>
            <p>
              Leases and handover protocols are signed on screen and turned into finished PDFs automatically.
            </p>
            <ul className="points">
              <li>On-screen signing with React Signature Canvas</li>
              <li>Lease and protocol PDFs generated with PDFKit</li>
              <li>
                For imported leases, GPT-4o locates each signature on the scan, and it is cropped out and
                reused in the new PDF
              </li>
            </ul>
          </div>
          <div className="signing" aria-hidden="true">
            <div className="pad">
              <span>Sign here</span>
              <b>Jonas Weber</b>
            </div>
            <div className="pdf">
              <i />
              <i />
              <i />
              <i />
              <b>Jonas Weber</b>
              <span>Lease.pdf</span>
            </div>
          </div>
        </div>

        <div className="feature">
          <h3>The platform around it</h3>
        </div>
        <PointGrid points={portalPlatform} />

        <p className="stack">
          <b>AI used</b> GPT-4o with vision, prompt engineering, structured JSON output
          <br />
          <b>Built with</b> React, shadcn/ui, Tailwind CSS, Node.js, Express, TypeScript, PostgreSQL, Prisma,
          PDFKit, React Signature Canvas, Sharp, AWS SES
        </p>
      </div>
    </section>
  );
}
