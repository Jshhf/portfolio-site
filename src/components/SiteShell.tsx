import { Outlet } from "react-router-dom";
import { NavBar } from "./NavBar";

export function SiteShell() {
  return (
    <div className="page-shell">
      <NavBar />
      <main>
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="container site-footer__inner">
          <p>这个站点主要用来展示我的代表项目、真实页面截图和求职阶段的项目表达。</p>
          <a href="mailto:hello@portfolio.dev">hello@portfolio.dev</a>
        </div>
      </footer>
    </div>
  );
}
