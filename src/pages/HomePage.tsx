import { Link } from "react-router-dom";
import { SectionHeading } from "../components/SectionHeading";
import { SoftButton } from "../components/SoftButton";
import { SoftCard } from "../components/SoftCard";
import { IconGlyph } from "../components/IconGlyph";
import { features, metrics, portfolioHero } from "../data/siteContent";

export function HomePage() {
  return (
    <>
      <section className="hero section-space">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Java Backend / Full-stack</span>
            <h1>我把做过的项目整理成了一套更适合求职展示的作品集。</h1>
            <p className="hero-text">
              重点不是把页面做得多花，而是让 HR 打开之后能很快知道我主要做什么、
              项目做到什么程度，以及我在后端开发、业务拆解和项目表达上的能力。
            </p>
            <div className="hero-actions">
              <SoftButton icon to="/content" variant="primary">
                看代表项目
              </SoftButton>
              <SoftButton to="/content#overview" variant="secondary">
                直接看项目概览
              </SoftButton>
            </div>

            <div className="metric-row">
              {metrics.map((metric) => (
                <SoftCard className="metric-card" key={metric.label}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                  <p>{metric.note}</p>
                </SoftCard>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit-cluster" aria-hidden="true">
              <div className="orbit orbit--outer">
                <div className="orbit orbit--middle">
                  <div className="orbit orbit--inner">
                    <div className="orbit-core surface-panel">
                      <span className="orbit-badge">Portfolio</span>
                      <p>代表项目、业务链路和真实页面截图</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <SoftCard className="floating-panel">
              <div className="floating-panel__top">
                <div className="icon-well">
                  <IconGlyph name="layers" />
                </div>
                <div>
                  <span className="micro-label">代表项目</span>
                  <h3>{portfolioHero.title}</h3>
                </div>
              </div>
              <p>
                这个项目是我目前作品集里的主展示内容，能比较完整地说明我在点餐业务、
                后端工程结构、缓存和实时提醒这些方向上的实现能力。
              </p>
              <Link className="text-link" to="/content">
                查看完整项目页
              </Link>
            </SoftCard>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container">
          <SectionHeading
            description="我希望首页先把方向和代表项目说清楚，再把能力拆成几个 HR 比较容易快速扫过的维度。"
            eyebrow="我能做什么"
            title="这里放的不是空话，都是我想在面试里继续往下展开的内容。"
          />

          <div className="card-grid card-grid--three">
            {features.map((feature) => (
              <SoftCard className="feature-card" key={feature.title}>
                <div className="icon-well icon-well--large">
                  <IconGlyph name={feature.icon} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </SoftCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
