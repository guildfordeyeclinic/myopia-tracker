const MYOPIC = "#e07a5f";
const CLEAR = "#334155";

function Person({
  x,
  color,
  small = false,
}: {
  x: number;
  color: string;
  small?: boolean;
}) {
  const head = small ? 7 : 9;
  const bodyW = small ? 16 : 22;
  const bodyH = small ? 16 : 22;
  const y = small ? 28 : 8;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx={bodyW / 2} cy={head} r={head} fill={color} />
      <rect
        x={0}
        y={head * 2 + 2}
        width={bodyW}
        height={bodyH}
        rx={bodyW / 2}
        fill={color}
      />
    </g>
  );
}

function Family({
  left,
  right,
  child,
}: {
  left: string;
  right: string;
  child: string;
}) {
  return (
    <svg viewBox="0 0 78 62" className="mx-auto h-14 w-full" aria-hidden>
      <Person x={4} color={left} />
      <Person x={30} color={right} />
      <Person x={54} color={child} small />
    </svg>
  );
}

const GENETICS = [
  {
    odds: "1 in 2",
    who: "Both parents are myopic",
    left: MYOPIC,
    right: MYOPIC,
    child: MYOPIC,
  },
  {
    odds: "1 in 3",
    who: "One parent is myopic",
    left: MYOPIC,
    right: CLEAR,
    child: CLEAR,
  },
  {
    odds: "1 in 4",
    who: "Neither parent is myopic",
    left: CLEAR,
    right: CLEAR,
    child: CLEAR,
  },
];

const DISEASES = [
  {
    title: "Glaucoma",
    src: "/parent-education/glaucoma.jpg",
    alt: "Clinic photo of an optic nerve, the part of the eye damaged in glaucoma",
  },
  {
    title: "Retinal detachment",
    src: "/parent-education/retinal-detachment.jpg",
    alt: "Clinic photo of a retina lifting off, as in a retinal detachment",
  },
  {
    title: "Myopic maculopathy",
    src: "/parent-education/myopic-maculopathy.jpg",
    alt: "Fundus photo of myopic maculopathy, with pale areas of macular atrophy",
  },
];

const LIFESTYLE = [
  {
    title: "Little time outdoors",
    detail: "Less outdoor daylight is linked with a higher chance of myopia.",
  },
  {
    title: "Long near work",
    detail: "Hours of reading, homework, and close-up screens add to the risk.",
  },
  {
    title: "Dim light for near tasks",
    detail: "Poor lighting while doing close work is also associated with myopia.",
  },
];

/** Reported fold-increase vs eyes without myopia. Flitcroft 2012. */
const RISKS = [
  {
    rx: "−2.00 D",
    glaucoma: "1.7×",
    detachment: "3.1×",
    maculopathy: "2.2×",
    tone: "bg-amber-50",
  },
  {
    rx: "−4.00 D",
    glaucoma: "2.5×",
    detachment: "9×",
    maculopathy: "9.7×",
    tone: "bg-amber-100",
  },
  {
    rx: "−6.00 D",
    glaucoma: "2.5×",
    detachment: "21.5×",
    maculopathy: "40.6×",
    tone: "bg-orange-100",
  },
  {
    rx: "−8.00 D",
    glaucoma: "Not reported",
    detachment: "44.2×",
    maculopathy: "126.8×",
    tone: "bg-red-100",
  },
];

export function ParentMyopiaGuide() {
  return (
    <section className="no-print mt-6 space-y-6">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="text-base font-semibold text-slate-900">
            What causes myopia?
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Two things raise the chance a child will become myopic: family
            history, and how they spend their day.
          </p>
        </div>
        <div className="grid gap-px bg-slate-200 md:grid-cols-2">
          <div className="bg-white px-5 py-5">
            <h3 className="text-sm font-semibold text-slate-900">Genetics</h3>
            <p className="mt-1 text-sm text-slate-600">
              The chance is higher when parents are myopic. In large studies it
              is roughly:
            </p>
            <ul className="mt-4 grid grid-cols-3 gap-2">
              {GENETICS.map((item) => (
                <li
                  key={item.odds}
                  className="rounded-xl bg-slate-50 px-2 py-3 text-center"
                >
                  <Family left={item.left} right={item.right} child={item.child} />
                  <p className="mt-1 text-lg font-bold text-teal-800 sm:text-xl">
                    {item.odds}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-slate-600">
                    {item.who}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white px-5 py-5">
            <h3 className="text-sm font-semibold text-slate-900">Lifestyle</h3>
            <p className="mt-1 text-sm text-slate-600">
              Daily habits can push that risk up or down.
            </p>
            <ul className="mt-4 space-y-3">
              {LIFESTYLE.map((item) => (
                <li key={item.title}>
                  <p className="text-sm font-medium text-slate-900">
                    {item.title}
                  </p>
                  <p className="text-sm text-slate-600">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="text-base font-semibold text-slate-900">
            Myopia is more than blurry distance vision
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            A stronger prescription means a longer eye. That stretch raises the
            lifetime chance of other eye diseases. The numbers below are how
            much higher the risk is compared with eyes that are not myopic.
            They describe groups of people, not one child.
          </p>
        </div>
        <ul className="grid gap-4 px-5 py-5 sm:grid-cols-3">
          {DISEASES.map((item) => (
            <li key={item.title} className="text-center">
              <img
                src={item.src}
                alt={item.alt}
                className="mx-auto h-40 w-40 rounded-full object-cover shadow-sm ring-1 ring-slate-200"
              />
              <p className="mt-2 text-sm font-semibold text-slate-900">
                {item.title}
              </p>
            </li>
          ))}
        </ul>
        <div className="overflow-x-auto px-5 pb-4">
          <table className="w-full min-w-[520px] border-collapse text-sm">
            <caption className="sr-only">
              Higher lifetime risk of glaucoma, retinal detachment, and myopic
              maculopathy by glasses prescription
            </caption>
            <thead>
              <tr className="text-left text-slate-700">
                <th className="pb-2 pr-3 font-semibold">Prescription</th>
                <th className="pb-2 pr-3 font-semibold">Glaucoma</th>
                <th className="pb-2 pr-3 font-semibold">Retinal detachment</th>
                <th className="pb-2 font-semibold">Myopic maculopathy</th>
              </tr>
            </thead>
            <tbody>
              {RISKS.map((row) => (
                <tr key={row.rx} className={row.tone}>
                  <th className="px-2 py-2 text-left font-semibold text-slate-900">
                    {row.rx}
                  </th>
                  <td className="px-2 py-2 text-slate-800">{row.glaucoma}</td>
                  <td className="px-2 py-2 text-slate-800">{row.detachment}</td>
                  <td className="px-2 py-2 text-slate-800">{row.maculopathy}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            Risk multiples from Flitcroft DI. The complex interactions of
            retinal, optical and environmental factors in myopia aetiology.{" "}
            <em>Prog Retin Eye Res.</em> 2012;31:622–660. Family-history
            figures are the commonly cited “about 1 in 2 / 1 in 3 / 1 in 4”
            summary. Outdoor time: Rose KA, et al.{" "}
            <em>Ophthalmology.</em> 2008;115:1279–1285. Near work and lighting
            are reviewed in Wolffsohn JS, et al. <em>Cont Lens Anterior Eye.</em>{" "}
            2016;39:106–116. Glaucoma and retinal detachment photos are stills
            from Guildford Eye Clinic footage. The maculopathy photo shows
            macular atrophy in a highly myopic eye. Coral figures are myopic
            family members. Treating myopia early is about slowing eye growth,
            not only clearing up distance blur.
          </p>
        </div>
      </div>
    </section>
  );
}
