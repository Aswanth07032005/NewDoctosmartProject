
import {
  Heart, Activity, Bell, Sparkles, Search, Menu,
  ChevronDown, Clock, Plus, Minus, ArrowUpRight, Maximize2,
  PieChart, Settings
} from "lucide-react";
import "./HealthDashboard.css";
import { useState } from "react";

const months = ["Jan", "", "Mar", "", "May", "", "Jul"];
const barHeights = [30, 38, 45, 55, 70, 60, 50, 65, 95, 55, 40, 60, 35, 70];

export default function HealthDashboard() {
  const [activeTab, setActiveTab] = useState("Tracker");
  const tabs = ["Tracker", "MedicalAnalytics", "FitnessMetrics", "PatientInsights", "AI Healthcare"];

  return (
    <div className="hd-page">
      {/* Sidebar */}
      <aside className="hd-sidebar">
        <SideIcon active>SpO2</SideIcon>
        <SideIcon><Activity size={16} /></SideIcon>
        <SideIcon>BMI</SideIcon>
        <SideIcon><Heart size={16} /></SideIcon>
        <SideIcon><Search size={16} /></SideIcon>
        <SideIcon><Settings size={16} /></SideIcon>
      </aside>

      {/* Main panel */}
      <div className="hd-main">
        <div className="hd-panel">
          {/* Top bar */}
          <div className="hd-topbar">
            <div className="hd-brand">
              <div className="hd-logo">O</div>
              <div className="hd-brand-text">
                <p className="hd-brand-title">Orbix Studio</p>
                <p className="hd-brand-sub">Dashboard</p>
              </div>
              <ChevronDown size={14} className="hd-muted" />
            </div>

            <div className="hd-top-actions">
              <IconPill><Activity size={14} /></IconPill>
              <IconPill><Sparkles size={14} /></IconPill>
              <span className="hd-divider" />
              <IconPill><Bell size={14} /></IconPill>
              <span className="hd-date-pill">Sat, 26 Aug</span>
              <div className="hd-menu-btn">
                <Menu size={14} color="#fff" />
              </div>
            </div>
          </div>

          {/* Heading + filters */}
          <div className="hd-heading-row">
            <div>
              <h1 className="hd-title">Dashboard</h1>
              <p className="hd-subtitle">Health Records</p>
            </div>
            <div className="hd-filters">
              <FilterPill icon={<Activity size={13} />}>Sep 02 - Sep 09</FilterPill>
              <FilterPill icon={<Clock size={13} />}>24h</FilterPill>
              <button className="hd-weekly-btn">
                Weekly
                <span className="hd-weekly-icon">
                  <ArrowUpRight size={13} />
                </span>
              </button>
            </div>
          </div>

          {/* Grid row 1 */}
          <div className="hd-grid-1">
            {/* Analytics card */}
            <Card className="hd-analytics-card">
              <div className="hd-card-label">
                <span className="hd-star">✳</span>
                <span>Analytics</span>
              </div>

              <div className="hd-metrics-row">
                <div className="hd-metrics-group">
                  <Metric label="Tracker" value="09.45" unit="AM" tag="+30min" />
                  <Metric value="98.57" unit="°" tag="+30min" sub="3.62%" />
                </div>
                <div className="hd-mini-btns">
                  <RoundBtn><Plus size={14} /></RoundBtn>
                  <RoundBtn><Minus size={14} /></RoundBtn>
                </div>
              </div>

              <BarChart />

              <div className="hd-tabs">
                {tabs.map((t) => (
                  <button
                    key={t}
                    onClick={() => setActiveTab(t)}
                    className={t === activeTab ? "hd-tab hd-tab-active" : "hd-tab"}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </Card>

            {/* Oxygen + bpm column */}
            <div className="hd-col">
              <Card>
                <p className="hd-card-sublabel">Oxygen</p>
                <p className="hd-big-stat">97.5%</p>
                <p className="hd-tiny-muted">±0.2% from last week</p>
              </Card>
              <Card className="hd-blue-card">
                <p className="hd-time-label">12:02</p>
                <p className="hd-bpm-stat">
                  89 <span className="hd-bpm-unit">bpm</span>
                </p>
                <p className="hd-tiny-muted">±0.2% from last week</p>
              </Card>
            </div>

            {/* Wellness + News column */}
            <div className="hd-col">
              <Card className="hd-relative">
                <div className="hd-wellness-row">
                  <span className="hd-dot-label">
                    <span className="hd-dot hd-dot-lime" /> Wellness
                  </span>
                  <span className="hd-dot-label">
                    <span className="hd-dot hd-dot-black" /> News
                  </span>
                </div>
                <p className="hd-kcal-stat">19,365.29</p>
                <div className="hd-kcal-row">
                  <span>KCAL Totaly</span>
                  <span className="hd-up-green">+18%</span>
                </div>
                <p className="hd-blockchain-text">
                  PERFECT WELLNESS METRICS BASED ON <b>BLOCKCHAIN</b>
                </p>
                <RoundBtn className="hd-abs-tr"><Plus size={14} /></RoundBtn>
              </Card>

              <Card className="hd-stats-card hd-relative">
                <div>
                  <p className="hd-stat-num">265</p>
                  <p className="hd-stat-label">Calories<br />Burned</p>
                </div>
                <div>
                  <p className="hd-stat-num">8</p>
                  <p className="hd-stat-label">Workouts<br />Completed</p>
                </div>
                <span className="hd-abs-tr hd-up-green hd-small">+04%</span>
              </Card>
            </div>
          </div>

          {/* Bottom row */}
          <div className="hd-grid-2">
            {/* dB card */}
            <Card className="hd-lime-card hd-relative">
              <div className="hd-db-top">
                <span className="hd-db-up">
                  <ArrowUpRight size={14} /> 06%
                </span>
                <div className="hd-db-dots">
                  <span className="hd-dot hd-dot-fade" />
                  <span className="hd-dot hd-dot-fade" />
                  <span className="hd-dot-circle">
                    <span className="hd-dot-inner" />
                  </span>
                </div>
              </div>
              <p className="hd-db-label">db</p>
              <p className="hd-db-value">10.57</p>
              <svg viewBox="0 0 60 130" className="hd-body-svg">
                <circle cx="30" cy="14" r="9" fill="black" />
                <path
                  d="M30 24c-10 0-14 8-14 16v22c0 4 3 7 6 7l1 30c0 5 4 9 7 9s7-4 7-9l1-30 1 30c0 5 4 9 7 9s6-4 6-9l1-30c3 0 6-3 6-7V40c0-8-4-16-14-16z"
                  fill="black"
                />
              </svg>
            </Card>

            {/* Breath level card */}
            <Card>
              <span className="hd-breath-up">
                <ArrowUpRight size={12} /> 278%
              </span>
              <BreathDots />
              <div className="hd-week-labels">
                {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                  <span key={i}>{d}</span>
                ))}
              </div>
            </Card>

            {/* Take a breath card */}
            <Card className="hd-breath-card">
              <div className="hd-breath-top">
                <h3 className="hd-breath-title">TAKE A<br />BREATH NOW</h3>
                <p className="hd-breath-note">
                  Wait 2 sec, and then<br />take a deep breath!
                </p>
              </div>
              <div className="hd-breath-footer">
                <div>
                  <p className="hd-breath-meta">35.m2</p>
                  <p className="hd-breath-status">Breath Level is Normal now 12</p>
                </div>
                <RoundBtn><PieChart size={14} /></RoundBtn>
              </div>
            </Card>
          </div>
        </div>

        {/* Footer mini controls */}
        <div className="hd-footer">
          <Maximize2 size={14} />
          <div className="hd-fab">
            <ArrowUpRight size={13} color="#bef264" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Reusable pieces ---------------- */

function Card({ children, className = "" }) {
  return <div className={`hd-card ${className}`}>{children}</div>;
}

function SideIcon({ children, active }) {
  return (
    <div className={active ? "hd-side-icon hd-side-icon-active" : "hd-side-icon"}>
      {children}
    </div>
  );
}

function IconPill({ children }) {
  return <div className="hd-icon-pill">{children}</div>;
}

function FilterPill({ icon, children }) {
  return (
    <button className="hd-filter-pill">
      {icon}
      <span>{children}</span>
      <ChevronDown size={12} className="hd-muted" />
    </button>
  );
}

function RoundBtn({ children, className = "" }) {
  return <button className={`hd-round-btn ${className}`}>{children}</button>;
}

function Metric({ label, value, unit, tag, sub }) {
  return (
    <div className="hd-metric">
      {label && <p className="hd-metric-label">{label}</p>}
      <div className="hd-metric-value-row">
        <span className="hd-metric-value">{value}</span>
        <span className="hd-metric-unit">{unit}</span>
      </div>
      <div className="hd-metric-tags">
        <span className="hd-tag">{tag}</span>
        {sub && <span className="hd-sub">{sub}</span>}
      </div>
    </div>
  );
}

function BarChart() {
  const max = Math.max(...barHeights);
  return (
    <div className="hd-chart">
      <div className="hd-bars">
        {barHeights.map((h, i) => {
          const isPeak = h === max;
          const isLast = i === barHeights.length - 1;
          let cls = "hd-bar";
          if (isPeak) cls += " hd-bar-peak";
          else if (isLast) cls += " hd-bar-last";
          return <div key={i} className={cls} style={{ height: `${h}%` }} />;
        })}
      </div>
      <div className="hd-chart-labels">
        {months.map((m, i) => (
          <span key={i}>{m}</span>
        ))}
      </div>
      <div className="hd-chart-yaxis">
        <span>10%</span>
        <span>00%</span>
        <span>00%</span>
      </div>
    </div>
  );
}

function BreathDots() {
  const dots = [40, 30, 50, 35, 55, 30, 45];
  return (
    <div className="hd-breath-dots">
      {dots.map((y, i) => (
        <div key={i} className="hd-breath-col">
          <span className="hd-breath-dot" style={{ marginBottom: `${y}%` }} />
          <span className="hd-breath-line" />
        </div>
      ))}
    </div>
  );
}
