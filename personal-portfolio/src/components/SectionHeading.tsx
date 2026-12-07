type SectionHeadingProps = {
  kicker: string;
  title: string;
  lead?: string;
  kickerClassName?: string;
};

export function SectionHeading({
  kicker,
  title,
  lead,
  kickerClassName,
}: SectionHeadingProps) {
  const kickerClass = ["kicker", kickerClassName].filter(Boolean).join(" ");

  return (
    <div className="sec-head rv">
      <div>
        <div className={kickerClass}>{kicker}</div>
        <h2>{title}</h2>
      </div>
      {lead ? <p className="lead">{lead}</p> : null}
    </div>
  );
}
