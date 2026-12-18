
import type { HTMLAttributes } from "react";

type SectionProps = HTMLAttributes<HTMLElement>;

function Section({ children, className = "", ...props }: SectionProps) {
  return (
    <section
      className={`relative min-h-[100dvh] ${className}`}
      {...props}
    >
      {children}
    </section>
  );
}

export default Section;

/**
 * 
<Section className="flex flex-col justify-center px-6 pt-20 pb-12 md:px-16">

  <SectionHeader
    title={data.title}
    question={data.question}
    className="max-w-2xl"
  />

  <SectionBody
    paragraphs={data.paragraphs}
    onOpenModal={openModal}
    className="mt-8 max-w-lg"
  />

  <SectionLinks
    links={data.links}
    onOpenModal={openModal}
    className="mt-8 flex flex-wrap gap-6"
  />

  <SectionCaption className="mt-auto pt-12">
    {data.caption}
  </SectionCaption>

</Section>


const t = useTranslations("homepage");

const data = {
  title: t("sections.dream.title"),
  question: t("sections.dream.question"),
  paragraphs: t.raw("sections.dream.paragraphs") as Paragraph[],
  statement: t("sections.dream.statement"),
  links: t.raw("sections.dream.links") as SectionLinkItem[],
  caption: t("sections.dream.caption"),
};

 */