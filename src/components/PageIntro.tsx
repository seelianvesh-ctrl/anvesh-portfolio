type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <section className="border-b border-hairline bg-paper">
      <div className="mx-auto max-w-[1320px] px-5 pb-14 pt-32 sm:px-8 sm:pb-16 sm:pt-36 lg:px-12 lg:pb-20">
        <p className="eyebrow text-terracotta">{eyebrow}</p>
        <h1 className="display-2 mt-5 max-w-[920px] text-ink">{title}</h1>
        <p className="lede mt-5 max-w-[760px] text-muted-ink">{description}</p>
      </div>
    </section>
  );
}
