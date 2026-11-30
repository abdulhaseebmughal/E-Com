import { Link } from "react-router-dom";
import { Accordion } from "../components/Accordion";
import { PageMeta } from "../components/PageMeta";
import { PageHeader } from "../components/SectionTitle";
import { FAQS } from "../data/content";

export function Faq() {
  return (
    <>
      <PageMeta title="FAQ" description="Answers to the most common MODERNO questions." />
      <PageHeader title="FAQ" breadcrumb={[{ label: "Home", to: "/" }, { label: "FAQ" }]} />

      <div className="mx-auto max-w-copy px-5 pb-24 pt-6">
        <p className="max-w-[560px] text-[13px] leading-relaxed text-muted">
          Everything you need to know about ordering, delivery and caring for your pieces. If your
          question is not answered here, our advisors are one message away.
        </p>

        <div className="mt-10">
          <Accordion
            defaultOpen={0}
            items={FAQS.map((faq) => ({
              title: faq.q,
              content: <p>{faq.a}</p>,
            }))}
          />
        </div>

        <div className="mt-12 border border-line p-6 text-center md:p-10">
          <h2 className="text-[15px] font-medium">Still have questions?</h2>
          <p className="mx-auto mt-2 max-w-[380px] text-[12px] leading-relaxed text-muted">
            Our client advisors answer within one business day, Monday to Friday.
          </p>
          <Link to="/contacts" className="btn-primary mt-6">
            Contact us
          </Link>
        </div>
      </div>
    </>
  );
}
