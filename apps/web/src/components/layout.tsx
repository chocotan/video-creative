import { useAuth } from '../auth'
import type { PropsWithChildren } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { primaryNav } from '../config/navigation'

export function MarketingLayout({ children }: PropsWithChildren) {
  return (
    <div className="landing-shell">
      <header className="topbar-fixed">
        <Link className="brand" to="/">
          Neon Observatory
        </Link>
        <nav className="topbar-nav" aria-label="主导航">
          <Link to="/" className="nav-active">首页</Link>
          <Link to="/dashboard">工作台</Link>
          <button type="button">案例展示</button>
          <button type="button">价格方案</button>
        </nav>
        <div className="topbar-actions">
          <button className="icon-btn" aria-label="Notifications">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z"/>
            </svg>
          </button>
          <button className="icon-btn" aria-label="Account">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          </button>
        </div>
      </header>
      <main className="landing-main">
        {children}
      </main>
    </div>
  )
}

export function AppLayout({ title, eyebrow, children }: PropsWithChildren<{ title: string; eyebrow: string }>) {
  const { session, signOut } = useAuth()

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <p className="sidebar-kicker">AI 工作室</p>
          <Link className="brand brand--compact" to="/dashboard">
            Neon Observatory
          </Link>
        </div>

        <nav className="sidebar-nav" aria-label="工作区导航">
          {primaryNav.slice(2).map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass}>
              <span>{item.label}</span>
              <small>{item.description}</small>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-card glass-card">
          <p className="eyebrow">当前状态</p>
          <strong>本地工作流已就绪</strong>
          <p className="muted">路由、数据存储、生成链路与本地导出能力都已接通。</p>
        </div>
      </aside>

      <main className="workspace">
        <header className="workspace-header">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
          </div>
          <div className="workspace-actions">
            <span className="session-chip">{session?.email}</span>
            <button className="button button--secondary" onClick={signOut} type="button">
              退出登录
            </button>
          </div>
        </header>
        {children}
      </main>
    </div>
  )
}

function navLinkClass({ isActive }: { isActive: boolean }) {
  return `nav-link${isActive ? ' nav-link--active' : ''}`
}
