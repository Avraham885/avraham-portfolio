type ProjectStoryBlocksProps = {
  businessChallenge: string;
  solution: string;
  impact: string;
  technologies: string;
  borderAccentClass?: string;
  /** When true, omit outer card (for nesting inside another card). */
  embedded?: boolean;
};

export default function ProjectStoryBlocks({
  businessChallenge,
  solution,
  impact,
  technologies,
  borderAccentClass = "border-t-blue-500",
  embedded = false,
}: ProjectStoryBlocksProps) {
  const sections: { title: string; body: string }[] = [
    { title: "האתגר העסקי:", body: businessChallenge },
    { title: "הפתרון והארכיטקטורה:", body: solution },
    { title: "שורת הרווח:", body: impact },
    { title: "טכנולוגיות:", body: technologies },
  ];

  const inner = (
    <div className="space-y-8">
      {sections.map(({ title, body }) => (
        <section key={title}>
          <h2 className="text-xl font-bold text-slate-800 mb-3">{title}</h2>
          <p className="text-slate-600 leading-relaxed">{body}</p>
        </section>
      ))}
    </div>
  );

  if (embedded) {
    return <div className={`border-t-4 ${borderAccentClass} pt-6 pb-2`}>{inner}</div>;
  }

  return (
    <div className={`bg-white p-8 rounded-2xl shadow-sm border border-slate-100 mb-12 border-t-4 ${borderAccentClass}`}>
      {inner}
    </div>
  );
}
