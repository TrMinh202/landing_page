import T from "@/components/T";
import Icon from "@/components/Icon";
import Logo from "@/components/Logo";
import LangToggle from "@/components/LangToggle";
import TransitMap from "@/components/TransitMap";
import Work from "@/components/Work";
import ContactForm from "@/components/ContactForm";
import Effects from "@/components/Effects";
import { brand, contact, serviceGroups, steps } from "@/data/content";

function SectionHead({ tag, title }: { tag: [string, string]; title: [string, string] }) {
  return (
    <div>
      <span className="tag"><i /><T vi={tag[0]} en={tag[1]} /></span>
      <h2><T vi={title[0]} en={title[1]} /></h2>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Effects />
      <nav>
        <div className="bar">
          <a className="logo" href="#top"><Logo />{brand}</a>
          <div className="links">
            <a href="#services"><T vi="Dịch vụ" en="Services" /></a>
            <a href="#work"><T vi="Dự án" en="Work" /></a>
            <a href="#process"><T vi="Quy trình" en="Process" /></a>
          </div>
          <LangToggle />
          <a className="btn" href="#contact"><T vi="Gửi dự án" en="Start a project" /></a>
        </div>
      </nav>

      <header className="hero band" id="top">
        <div className="wrap top">
          <div>
            <span className="status"><i /><T vi="Đang nhận dự án mới" en="Taking on new projects" /></span>
            <h1><T vi="Web và AI, từ ý tưởng đến sản phẩm chạy thật." en="Web and AI, from idea to a product that ships." /></h1>
            <p className="lead">
              <T
                vi="Studio làm website, web app và giải pháp AI (AI Agent, chatbot RAG, Computer Vision) cho doanh nghiệp, từ giao diện, backend đến mô hình AI, triển khai và bàn giao trọn gói."
                en="A studio building websites, web apps and AI solutions (AI agents, RAG chatbots, computer vision) for businesses, from interface and backend to AI models, deployed and handed over end to end."
              />
            </p>
            <div className="cta">
              <a className="btn" href="#contact"><T vi="Trao đổi dự án" en="Discuss your project" /><Icon name="arrow" /></a>
              <a className="btn ghost" href="#work"><T vi="Xem dự án" en="See our work" /></a>
            </div>
          </div>
          <TransitMap />
        </div>
      </header>

      <section className="band" id="services">
        <div className="wrap">
          <div className="head">
            <SectionHead tag={["Dịch vụ", "Services"]} title={["Web và AI, một đội làm trọn", "Web and AI, one team end to end"]} />
            <p className="lead">
              <T
                vi="Mỗi dự án kết thúc bằng sản phẩm chạy được, có tài liệu và bàn giao cho đội của bạn."
                en="Every project ends with a working, documented product, handed over to your team."
              />
            </p>
          </div>
          <div className="services">
            {serviceGroups.map((g) => (
              <article key={g.title.en} className="card">
                <h3><T t={g.title} /></h3>
                <ul>
                  {g.items.map((s) => (
                    <li key={s.title.en}>
                      <span className="ico"><Icon name={s.icon} /></span>
                      <div>
                        <h4><T t={s.title} /></h4>
                        <p><T t={s.body} /></p>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band flush" id="work">
        <div className="wrap">
          <Work heading={<SectionHead tag={["Dự án", "Work"]} title={["Dự án đã triển khai", "Selected work"]} />} />
          <p className="note">
            <T
              vi="Dự án doanh nghiệp thuộc sở hữu của công ty tương ứng; chỉ mô tả phạm vi công việc thành viên đảm nhận, không công bố mã nguồn hay dữ liệu nội bộ."
              en="Enterprise projects belong to the respective companies; only the member's scope of work is described, no internal code or data is disclosed."
            />
          </p>
        </div>
      </section>

      <section className="band flush" id="process">
        <div className="wrap">
          <div className="head">
            <SectionHead tag={["Quy trình", "Process"]} title={["Làm theo từng chặng, có demo sau mỗi chặng", "Built in stages, with a demo after each"]} />
          </div>
          <div className="steps">
            {steps.map((s) => (
              <div key={s.title.en} className="card">
                <i />
                <h3><T t={s.title} /></h3>
                <p><T t={s.body} /></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band contact" id="contact">
        <div className="wrap">
          <div>
            <h2><T vi="Kể cho chúng tôi về dự án của bạn" en="Tell us about your project" /></h2>
            <p className="lead">
              <T
                vi="Gửi mô tả hoặc JD, chúng tôi phản hồi với hướng giải pháp, phạm vi và lộ trình đề xuất."
                en="Send a brief or JD and we reply with a proposed approach, scope and timeline."
              />
            </p>
            <div className="cinfo">
              <a href={`mailto:${contact.email}`}><span className="ci"><Icon name="mail" /></span><span className="sr">Email</span>{contact.email}</a>
              <div><span className="ci"><Icon name="pin" /></span><span className="sr"><T vi="Địa điểm" en="Based in" /></span><span><T t={contact.location} /></span></div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <footer className="band">
        <div className="wrap">
          <span>© 2026 {brand}</span>
          <span>Web · AI Agents · RAG · Computer Vision</span>
        </div>
      </footer>
    </>
  );
}
