import { SectionHeading } from "../components/SectionHeading";
import { SoftButton } from "../components/SoftButton";
import { SoftCard } from "../components/SoftCard";
import { IconGlyph } from "../components/IconGlyph";
import {
  portfolioHero,
  portfolioHighlights,
  portfolioNavItems,
  portfolioRelatedCards,
  portfolioSections,
  portfolioShots,
  portfolioStats,
} from "../data/siteContent";

function PortfolioSection({
  id,
  eyebrow,
  title,
  body,
  points,
  image,
  alt,
  caption,
  reverse = false,
}: (typeof portfolioSections)[number] & { reverse?: boolean }) {
  return (
    <section className={`portfolio-section ${reverse ? "portfolio-section--reverse" : ""}`} id={id}>
      <div className="portfolio-section__text">
        <span className="micro-label">{eyebrow}</span>
        <h2>{title}</h2>
        <p className="portfolio-section__lead">{body}</p>
        <ul className="portfolio-bullets">
          {points.map((point) => (
            <li key={point}>
              <span className="check-badge">
                <IconGlyph name="check" />
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <SoftCard className="portfolio-figure">
        <img alt={alt} className="portfolio-figure__image" src={image} />
        <div className="portfolio-figure__caption">
          <span className="micro-label">真实截图</span>
          <p>{caption}</p>
        </div>
      </SoftCard>
    </section>
  );
}

export function ContentPage() {
  const sections = portfolioSections;

  return (
    <>
      <section className="section-space content-hero">
        <div className="container">
          <SoftCard className="content-hero__card">
            <div className="content-hero__copy">
              <span className="eyebrow">{portfolioHero.eyebrow}</span>
              <h1>{portfolioHero.title}</h1>
              <p className="content-hero__subtitle">{portfolioHero.subtitle}</p>
              <p>{portfolioHero.description}</p>
            </div>

            <div className="content-summary">
              {portfolioStats.map((item) => (
                <div className="summary-pill" key={item.label}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </SoftCard>
        </div>
      </section>

      <section className="section-space section-space--tight">
        <div className="container content-grid">
          <article className="content-main">
            <SoftCard className="article-intro">
              <p className="lead">
                这页内容更像一份项目复盘。我把最值得展开的业务链路、技术实现和页面截图集中放在这里，
                方便先快速浏览，也方便在面试里顺着每个模块往下讲。
              </p>
            </SoftCard>

            <SoftCard className="checklist-card portfolio-highlight-card">
              <span className="micro-label">项目重点</span>
              <ul className="checklist">
                {portfolioHighlights.map((item) => (
                  <li key={item}>
                    <span className="check-badge">
                      <IconGlyph name="check" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </SoftCard>

            {sections.map((section, index) => (
              <PortfolioSection
                {...section}
                key={section.id}
                reverse={index % 2 === 1}
              />
            ))}

            <section className="portfolio-gallery">
              <SectionHeading
                eyebrow="真实截图"
                title="用截图把项目讲具体"
                description="配图不只是装饰，而是用来说明系统真实存在、功能真实跑通、界面真实可看。"
              />
              <div className="shot-grid">
                {portfolioShots.map((shot) => (
                  <SoftCard className="shot-card" key={shot.title}>
                    <img alt={shot.title} className="shot-image" src={shot.image} />
                    <div className="shot-copy">
                      <span className="micro-label">项目截图</span>
                      <h3>{shot.title}</h3>
                      <p>{shot.caption}</p>
                    </div>
                  </SoftCard>
                ))}
              </div>
            </section>
          </article>

          <aside className="sidebar-column">
            <SoftCard className="sidebar-card portfolio-nav-card" inset>
              <span className="micro-label">快速导航</span>
              <h3>直接跳到你最想看的部分</h3>
              <nav aria-label="作品页快速导航" className="portfolio-anchor-nav">
                {portfolioNavItems.map((item) => (
                  <a className="portfolio-anchor-link" href={`#${item.id}`} key={item.id}>
                    <span>{item.label}</span>
                    <IconGlyph name="arrow" />
                  </a>
                ))}
              </nav>
            </SoftCard>

            <SoftCard className="sidebar-card">
              <span className="micro-label">展示方式</span>
              <h3>这样看项目会更快抓到重点</h3>
              <p>
                页面现在更偏向项目复盘，不是功能清单。后面如果继续补简历链接、仓库地址或部署入口，
                也能直接接在这个结构里。
              </p>
              <SoftButton to="/" variant="secondary">
                返回首页
              </SoftButton>
            </SoftCard>
          </aside>
        </div>
      </section>

      <section className="section-space">
        <div className="container">
          <SectionHeading
            align="center"
            description="底部保留三块延展内容，但语气改得更像简历补充，不再是空泛的推荐区。"
            eyebrow="Next Steps"
            title="这份作品页后面还能继续补成更完整的求职材料。"
          />
          <div className="card-grid card-grid--three">
            {portfolioRelatedCards.map((card) => (
              <SoftCard className="related-card" key={card.title}>
                <div className="icon-well">
                  <IconGlyph name="grid" />
                </div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </SoftCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
