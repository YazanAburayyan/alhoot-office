import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { links, papers } from "@/lib/site";
import Container from "./Container";

export default function Prepare() {
  return (
    <section className="py-6">
      <Container>
      <div className="on-dark flex flex-wrap items-center gap-6 rounded-[22px] bg-green-900 p-5 text-white sm:gap-8 sm:p-9">
        <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-3.5">
          <h2 className="m-0 text-[26px] font-bold leading-[1.45] sm:text-[32px]">شو تجهّز قبل ما تكلمنا</h2>
          <p className="m-0 text-base leading-[1.9] text-text-on-dark">
            إذا الأوراق جاهزة، نقل الملكية غالباً يخلص بنفس اليوم.
          </p>
          <a href={links.whatsapp} className="btn btn-mint min-h-[44px] gap-2 self-start px-6 text-[15px]">
            <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" />
            ابعت الأوراق على واتساب
          </a>
        </div>
        <ul className="flex min-w-0 flex-[1.2_1_440px] flex-col gap-3">
          {papers.map((w) => (
            <li key={w.title} className="flex items-start gap-4 rounded-[14px] bg-white px-5 py-[18px] text-ink">
              <FontAwesomeIcon
                icon={w.icon}
                aria-hidden="true"
                className="mt-1 w-7 flex-none text-center text-2xl text-green-700"
              />
              <div className="flex flex-col gap-1">
                <strong className="text-[17px] font-bold">{w.title}</strong>
                <span className="text-[15px] leading-[1.8] text-muted">{w.text}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
      </Container>
    </section>
  );
}
