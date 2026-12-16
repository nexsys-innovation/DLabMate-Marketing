// Static previews of DLabMate screens, built from the real field labels in
// frontend/src/pages/CaseDetails. Names and numbers are sample data.
//
// To use a real screenshot instead, put the image in public/screens/ and pass
// its path, e.g. <CaseDetailsShot src="/screens/case-details.png" />.
import Image from 'next/image';
import type { ReactNode } from 'react';

const STAGES = ['Entered', 'Poured', 'Scanned', 'Designed', 'Milled', 'Printed', 'Finishing', 'Packed', 'Delivered'];

function Frame({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return (
    <figure className={`bg-white rounded-xl border border-border shadow-frame overflow-hidden text-left ${className}`}>
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-surface-alt">
        <span className="w-2.5 h-2.5 rounded-full bg-border" />
        <span className="w-2.5 h-2.5 rounded-full bg-border" />
        <span className="w-2.5 h-2.5 rounded-full bg-border" />
        <span className="ml-3 text-[11px] text-text-muted truncate">{title}</span>
      </div>
      {children}
    </figure>
  );
}

function Field({ label, value, mono = false }: { label: string; value: ReactNode; mono?: boolean }) {
  return (
    <div>
      <p className="text-[10.5px] font-medium uppercase tracking-wide text-text-muted">{label}</p>
      <p className={`mt-0.5 text-[13px] font-semibold text-text-primary ${mono ? 'tabular-nums' : ''}`}>{value}</p>
    </div>
  );
}

/** Hero: the Case Details screen, cropped. */
export function CaseDetailsShot({ src, alt = 'DLabMate case details screen' }: { src?: string; alt?: string }) {
  if (src) {
    return (
      <Frame title="app.dlabmate.com/cases">
        <Image src={src} alt={alt} width={1200} height={900} className="w-full h-auto" priority />
      </Frame>
    );
  }

  const current = STAGES.indexOf('Designed');

  return (
    <Frame title="app.dlabmate.com/cases/83-8-142">
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-border">
          <div>
            <p className="text-[11px] text-text-muted">← Back to Cases</p>
            <p className="mt-1.5 text-lg font-bold text-text-primary tabular-nums">Case 83-8-142</p>
            <p className="text-[13px] text-text-muted">Smile Dental Clinic · Dr. A. Shrestha</p>
          </div>
          <span className="shrink-0 mt-5 text-[11px] font-semibold text-primary border border-primary/30 rounded px-2 py-0.5">
            Designed
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4 py-5">
          <Field label="Patient" value="R. Gurung" />
          <Field label="Teeth No" value="11, 21" mono />
          <Field label="Unit" value="2" mono />
          <Field label="Work Type" value="Crown" />
          <Field label="Material" value="Zirconia" />
          <Field label="Shade" value="A2" />
          <Field label="Impression Type" value="Digital" />
          <Field label="Arrival Date (B.S.)" value="2083/08/22" mono />
          <Field label="Due / Delivery Date (B.S.)" value={<span className="text-[#9a5b12]">2083/08/28</span>} mono />
        </div>

        <div className="pt-4 border-t border-border">
          <p className="text-[10.5px] font-medium uppercase tracking-wide text-text-muted mb-3">Work Status</p>
          <ol className="flex items-center" aria-label="Production stages">
            {STAGES.map((stage, i) => (
              <li key={stage} className="flex items-center flex-1 last:flex-none" title={stage}>
                <span
                  className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                    i < current ? 'bg-primary' : i === current ? 'bg-primary ring-4 ring-primary/15' : 'bg-border'
                  }`}
                />
                {i < STAGES.length - 1 && <span className={`h-0.5 flex-1 ${i < current ? 'bg-primary' : 'bg-border'}`} />}
              </li>
            ))}
          </ol>
          <div className="mt-2 flex justify-between text-[10.5px] text-text-muted">
            <span>Entered</span>
            <span className="font-semibold text-primary">Designed</span>
            <span>Delivered</span>
          </div>
          <p className="mt-4 text-[12px] text-text-muted">
            Delivery Status: <span className="font-semibold text-text-primary">Undelivered</span>
          </p>
        </div>
      </div>
    </Frame>
  );
}

const UPPER = ['18', '17', '16', '15', '14', '13', '12', '11', '21', '22', '23', '24', '25', '26', '27', '28'];
const LOWER = ['48', '47', '46', '45', '44', '43', '42', '41', '31', '32', '33', '34', '35', '36', '37', '38'];

function ToothRow({ teeth, selected }: { teeth: string[]; selected: string[] }) {
  // Two quadrants of 8, with a gap at the midline.
  const halves = [teeth.slice(0, 8), teeth.slice(8)];
  return (
    <div className="grid grid-cols-2 gap-2">
      {halves.map((half, h) => (
        <div key={h} className="grid grid-cols-8 gap-1">
          {half.map((t) => (
            <span
              key={t}
              className={`aspect-square flex items-center justify-center rounded text-[10px] tabular-nums border ${
                selected.includes(t)
                  ? 'bg-primary border-primary text-white font-semibold'
                  : 'border-border text-text-muted'
              }`}
            >
              {t}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Case intake: FDI tooth chart with a per-tooth prescription. */
export function IntakePreview() {
  const selected = ['11', '21', '36'];
  return (
    <Frame title="Add Case · Teeth">
      <div className="p-5 space-y-1.5">
        <ToothRow teeth={UPPER} selected={selected} />
        <ToothRow teeth={LOWER} selected={selected} />
      </div>
      <table className="w-full text-[12px] border-t border-border">
        <thead>
          <tr className="text-left text-text-muted">
            <th className="font-medium px-5 py-2">Teeth</th>
            <th className="font-medium px-2 py-2">Work Type</th>
            <th className="font-medium px-2 py-2">Material</th>
            <th className="font-medium px-5 py-2 text-right">Shade</th>
          </tr>
        </thead>
        <tbody className="text-text-primary">
          <tr className="border-t border-border">
            <td className="px-5 py-2.5 tabular-nums font-semibold">11, 21</td>
            <td className="px-2 py-2.5">Crown</td>
            <td className="px-2 py-2.5">Zirconia</td>
            <td className="px-5 py-2.5 text-right">A2</td>
          </tr>
          <tr className="border-t border-border">
            <td className="px-5 py-2.5 tabular-nums font-semibold">36</td>
            <td className="px-2 py-2.5">Crown</td>
            <td className="px-2 py-2.5">PFM</td>
            <td className="px-5 py-2.5 text-right">A3</td>
          </tr>
        </tbody>
      </table>
    </Frame>
  );
}

/** Surgical guide case: the separate steps tracked for guide work. */
export function SurgicalGuidePreview() {
  const steps: { label: string; value: string; state: 'done' | 'now' | 'todo' }[] = [
    { label: 'CBCT', value: 'Received', state: 'done' },
    { label: 'Impression', value: 'Digital scan received', state: 'done' },
    { label: 'Implant Planning', value: 'Sites 36, 46 approved', state: 'done' },
    { label: 'Surgical Guide', value: 'In design', state: 'now' },
    { label: 'Printing Status', value: 'Pending', state: 'todo' },
    { label: 'Sleeve Status', value: 'Pending', state: 'todo' },
  ];
  return (
    <Frame title="Case 83-8-151 · Surgical Guide">
      <ul className="divide-y divide-border">
        {steps.map((s) => (
          <li key={s.label} className="flex items-center gap-3 px-5 py-3 text-[13px]">
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                s.state === 'done' ? 'bg-primary' : s.state === 'now' ? 'bg-amber' : 'bg-border'
              }`}
            />
            <span className="font-semibold text-text-primary w-36">{s.label}</span>
            <span className={s.state === 'todo' ? 'text-text-muted' : 'text-text-primary/80'}>{s.value}</span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

/** Clinic portal: the clinic's own case list with live stage and due date. */
export function ClinicPortalPreview() {
  const rows = [
    { no: '83-8-142', patient: 'R. Gurung', work: 'Crown ×2', stage: 'Designed', due: '08/28' },
    { no: '83-8-139', patient: 'S. Thapa', work: 'Bridge', stage: 'Finishing', due: '08/26' },
    { no: '83-8-131', patient: 'M. Karki', work: 'Denture', stage: 'Packed', due: '08/25' },
    { no: '83-8-120', patient: 'P. Rai', work: 'Crown', stage: 'Delivered', due: '08/21' },
  ];
  return (
    <Frame title="Clinic portal · My Cases">
      <div className="overflow-x-auto">
      <table className="w-full text-[12px] whitespace-nowrap">
        <thead>
          <tr className="text-left text-text-muted border-b border-border">
            <th className="font-medium px-5 py-2.5">Case No</th>
            <th className="font-medium px-2 py-2.5">Patient</th>
            <th className="font-medium px-2 py-2.5 hidden sm:table-cell">Work</th>
            <th className="font-medium px-2 py-2.5">Stage</th>
            <th className="font-medium px-5 py-2.5 text-right">Due (B.S.)</th>
          </tr>
        </thead>
        <tbody className="text-text-primary">
          {rows.map((r) => (
            <tr key={r.no} className="border-b border-border last:border-0">
              <td className="px-5 py-3 tabular-nums font-semibold">{r.no}</td>
              <td className="px-2 py-3">{r.patient}</td>
              <td className="px-2 py-3 hidden sm:table-cell">{r.work}</td>
              <td className={`px-2 py-3 ${r.stage === 'Delivered' ? 'text-text-muted' : 'text-primary font-semibold'}`}>{r.stage}</td>
              <td className="px-5 py-3 text-right tabular-nums text-text-muted">{r.due}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </Frame>
  );
}

/** The nine production stages as one connected pipeline. */
export function StagePipeline() {
  return (
    <ol className="relative grid grid-cols-1 sm:grid-cols-9 gap-y-0 sm:gap-x-0" aria-label="Production stages">
      {STAGES.map((stage, i) => (
        <li key={stage} className="relative flex sm:flex-col items-center sm:items-start gap-4 sm:gap-0 py-2.5 sm:py-0">
          {/* connector */}
          {i < STAGES.length - 1 && (
            <>
              <span className="hidden sm:block absolute top-[15px] left-8 right-0 h-px bg-primary/30" aria-hidden="true" />
              <span className="sm:hidden absolute left-[15px] top-[42px] bottom-[-10px] w-px bg-primary/30" aria-hidden="true" />
            </>
          )}
          <span
            className={`relative z-10 w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-[13px] font-semibold tabular-nums ${
              i === STAGES.length - 1 ? 'bg-primary text-white' : 'bg-white text-primary border border-primary/40'
            }`}
          >
            {i + 1}
          </span>
          <span className="sm:mt-3 text-[15px] font-semibold text-text-primary">{stage}</span>
        </li>
      ))}
    </ol>
  );
}
