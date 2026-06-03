import { useEffect, useRef, useState } from "react";
 
const NAV_LINKS = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Education", id: "education" },
  { label: "Certifications", id: "certifications" },
  { label: "Contact", id: "contact" },
];
 
const SKILLS = [
  {
    heading: "Programming Languages",
    items: ["Python (Pandas, NumPy, SQLAlchemy)", "PySpark", "SQL (Advanced)", "Bash (scripting basics)"],
  },
  {
    heading: "Data Engineering",
    items: [
      "ETL/ELT Pipeline Development",
      "Data Modeling",
      "Data Transformation",
      "Data Ingestion",
      "API Integration",
      "Data Quality Validation",
      "Apache Spark",
      "Databricks (Fundamentals)",
      "Snowflake (Fundamentals)"
    ],
  },
  {
    heading: "Databases",
    items: ["PostgreSQL", "MySQL", "SQL Server"],
  },
  {
    heading: "Workflow Orchestration",
    items: ["Apache Airflow", "DAG Development", "Workflow Scheduling", "Pipeline Monitoring"],
  },
  {
    heading: "Cloud Platforms",
    items: ["AWS (S3, Lambda, Glue, Redshift, IAM)", "Cloud Data Storage"],
  },
  {
    heading: "Analytics & BI",
    items: [
      "Data Analysis",
      "Exploratory Data Analysis (EDA)",
      "KPI Tracking",
      "Trend Analysis",
      "Performance Metrics",
      "Business Intelligence",
      "Tableau",
      "Power BI",
      "Dashboard Development",
      "Streamlit",
    ],
  },
  {
    heading: "Data Governance & Quality",
    items: [
      "Data Lineage Documentation",
      "Schema Validation",
      "Root Cause Analysis",
      "Process Documentation",
    ],
  },
  {
    heading: "Tools & Practices",
    items: [
      "Git",
      "GitHub",
      "Jira",
      "Agile / Sprint Workflows",
      "Prompt Engineering",
      "AI-Assisted Development",
      "GitHub Copilot",
      "Stakeholder Reporting",
      "Cross-Functional Collaboration",
      "Business Requirements Analysis",
    ],
  },
];
 
const EXPERIENCE = [
  {
    title: "Data Engineer Intern",
    company: "Raven Software Solutions",
    period: "May 2025 – May 2026",
    location: "Dallas, TX (Hybrid)",
    bullets: [
      "Developed and maintained 12+ Python-based ETL pipelines that extracted data from REST APIs, flat files, and relational databases, loading processed records into a centralized PostgreSQL data warehouse serving four internal business units.",
      "Designed and deployed Apache Airflow DAGs to schedule daily and weekly pipeline runs, reducing manual execution overhead by approximately 40% and improving on-time data delivery for downstream reporting teams.",
      "Wrote advanced SQL queries and stored procedures to perform multi-step data transformations across MySQL and SQL Server environments, consolidating fragmented source tables into clean, analytics-ready schemas.",
      "Monitored pipeline health through Airflow task logs and alert configurations, identifying and resolving data ingestion failures within SLA windows contributing to a pipeline reliability rate above 98% over a six-month period.",
      "Built and published Tableau and Power BI dashboards that surfaced weekly KPIs for operations and finance stakeholders, reducing ad hoc reporting turnaround from several hours to under 30 minutes per cycle.",
      "Collaborated with data analysts and product managers in Jira-managed Agile sprints to prioritize pipeline enhancements, translating business requirements into technical specifications with minimal back-and-forth revision.",
      "Produced data lineage and process documentation for all ingestion workflows, enabling the engineering team to onboard new contributors faster and maintain traceability during quarterly audits.",
      "Applied prompt engineering techniques with AI coding assistants to accelerate script drafting and SQL query optimization, cutting initial development time by roughly 20% on routine transformation tasks.",
      "Conducted root cause analysis on three recurring data quality failures traced to upstream schema changes, coordinating with source system owners to implement validation checks that prevented recurrence.",
    ],
  },
  {
    title: "Research Assistant – Information Technology",
    company: "BBA (IT) Program",
    period: "Oct 2022 – March 2023",
    location: "6 Months",
    bullets: [
      "Supported faculty-led research initiatives by collecting, validating, and analyzing business and technology datasets to identify trends and generate data-driven insights.",
      "Applied SQL and Excel-based data transformation techniques to clean and organize research data, improving data quality and analytical accuracy.",
      "Conducted literature reviews on business intelligence, information systems, digital transformation, and emerging technologies to support research findings and recommendations.",
      "Developed visual reports and dashboards to communicate key metrics, trends, and research outcomes to faculty members and student stakeholders.",
      "Documented research methodologies, data sources, and analytical processes to ensure consistency, reproducibility, and effective knowledge transfer.",
      "Collaborated with cross-functional academic teams to support research deliverables, presentations, and project reporting within established timelines.",
    ],
  },
];
 
const PROJECTS = [
  {
    title: "EV Market Intelligence & Investment Analytics Platform",
    problem:
      "The EV industry moves fast, and the data around it moves even faster — stock prices, production volumes, market share shifts, and investor sentiment all change daily across dozens of sources. The problem I set out to solve was simple but tedious: analysts and investors who wanted a coherent picture of how Tesla, BYD, and Rivian were performing had to manually pull data from multiple places, clean it themselves, and rebuild their comparisons from scratch every single time. There was no single source of truth, no automation, and no consistency.",
    approach:
      "I built this platform using an end-to-end data engineering pipeline in Python to ingest multi-source EV market data, applied structured ETL transformations with validation logic, and loaded everything into a centralized PostgreSQL warehouse serving as the single source of truth. Apache Airflow handled orchestration, ensuring automated scheduling and failure tracking. I developed advanced SQL analytics to compute growth trends, volatility, trading activity, and investment ranking scores across EV manufacturers. The system was fully version-controlled using Git and GitHub.",
    output:
      "The final output is a Streamlit-based interactive dashboard that allows stakeholders to compare EV companies using real-time analytics, eliminating manual spreadsheet-based analysis and reducing reporting effort significantly.",
    stack: [
      "Python", "Pandas", "NumPy", "SQLAlchemy", "REST APIs",
      "Apache Airflow", "PostgreSQL", "SQL Analytics", "Streamlit", "Git", "GitHub",
    ],
    architecture: `
  ┌─────────────────────────────────────────────────────────────────┐
  │                    DATA SOURCES                                 │
  │   REST APIs · Flat Files · Market Data Feeds                   │
  └──────────────────────┬──────────────────────────────────────────┘
                         │ Python Ingestion (Pandas, SQLAlchemy)
                         ▼
  ┌──────────────────────────────────────────────────────────────────┐
  │               APACHE AIRFLOW ORCHESTRATION                       │
  │        DAG Scheduling · Task Monitoring · Failure Alerts         │
  └──────────────────────┬───────────────────────────────────────────┘
                         │ Orchestrates ETL & Validation 
                         ▼
  ┌──────────────────────────────────────────────────────────────────┐
  │              POSTGRESQL DATA WAREHOUSE                           │
  │       Clean Schemas · Analytics-Ready Tables · SQL Analytics     │
  └──────────────────────┬───────────────────────────────────────────┘
                         │ Advanced SQL · KPI Queries
                         ▼
  ┌──────────────────────────────────────────────────────────────────┐
  │             STREAMLIT INTERACTIVE DASHBOARD                      │
  │   Growth Trends · Volatility · Investment Rankings · Comparisons │
  └──────────────────────────────────────────────────────────────────┘`,
    github: "https://github.com",
  },
  {
    title: "Zero Trust Architecture Implementation & Security Analytics",
    problem:
      "Most cloud security issues are not detected until after an incident occurs. The core problem I addressed was the lack of visibility into over-privileged access patterns in multi-tenant cloud environments, where IAM roles accumulate unnecessary permissions over time without detection.",
    approach:
      "I built a Python-based security analytics framework that ingests IAM logs, access events, and permission data into a structured SQL database. I developed automated parsing scripts to evaluate AWS IAM policies against least-privilege benchmarks, identifying high-risk access patterns. A risk-scoring model was implemented to quantify user identity risk based on access behavior deviation, resource sensitivity, and frequency patterns. Additionally, I designed governance documentation aligned with NIST and SOC 2 standards.",
    output:
      "The system output was visualized using Power BI dashboards, providing real-time monitoring of access violations, policy drift, and risk trends — giving security stakeholders operational clarity without requiring SQL expertise.",
    stack: [
      "Python", "SQL", "AWS IAM", "Power BI",
      "Data Governance", "Risk Modeling", "Security Analytics", "Logging Systems",
      "NIST Framework", "SOC 2 Principles",
    ],
    architecture: `
  ┌─────────────────────────────────────────────────────────────────┐
  │                    DATA SOURCES                                 │
  │       AWS IAM Logs · Access Events · Cloud Permission Data      │
  └──────────────────────┬──────────────────────────────────────────┘
                         │ Python Ingestion & Log Parsing
                         ▼
  ┌──────────────────────────────────────────────────────────────────┐
  │             STRUCTURED SQL DATABASE                              │
  │       Real-Time Querying · Multi-Tenant Access Events            │
  └──────────────────────┬───────────────────────────────────────────┘
                         │ IAM Policy Parsing · Least-Privilege Benchmarking
                         ▼
  ┌──────────────────────────────────────────────────────────────────┐
  │               RISK SCORING ENGINE (Python)                       │
  │   Access Frequency · Resource Sensitivity · Behavioral Deviation │
  │   → 23 High-Risk Access Patterns Identified                      │
  └──────────────────────┬───────────────────────────────────────────┘
                         │ Governance Docs (NIST · SOC 2)
                         ▼
  ┌──────────────────────────────────────────────────────────────────┐
  │                POWER BI DASHBOARD                                │
  │   Policy Violations · Access Drift · Risk Trend Monitoring       │
  └──────────────────────────────────────────────────────────────────┘`,
    github: "https://github.com",
  },
];
 
const EDUCATION = [
  {
    degree: "Master of Science, Information Technology and Management (ITM)",
    university: "Webster University · San Antonio, TX",
    gpa: "GPA 3.94 / 4.0",
    date: "December 2025",
    coursework:
      "Data Warehousing & ETL, Database Systems, Business & Data Analytics, Statistics, Cloud Computing, IT Systems & Security",
  },
  {
    degree: "Bachelor of Business Administration (BBA)",
    university: "Osmania University · Hyderabad, India",
    gpa: "GPA 9.5 / 10",
    date: "May 2023",
    coursework:
      "Financial Accounting, IT Business Operations, HRIS, Mathematics, Finance, Business Analytics, Management",
  },
];
 
function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}
 
function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
 
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);
 
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled ? "#fff" : "transparent",
        borderBottom: scrolled ? "1px solid #e5e5e5" : "none",
        transition: "background 0.3s, border 0.3s",
        padding: "0 2rem",
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 60,
        }}
      >
        <span
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            fontSize: 18,
            letterSpacing: "-0.5px",
            color: "#111",
            cursor: "pointer",
          }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          SR
        </span>
 
        <div className="desktop-nav" style={{ display: "flex", gap: "0.25rem" }}>
          {NAV_LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollTo(l.id)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                fontWeight: 500,
                color: "#444",
                padding: "6px 12px",
                borderRadius: 20,
                letterSpacing: "0.02em",
                transition: "background 0.2s, color 0.2s",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "#111";
                e.target.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "none";
                e.target.style.color = "#444";
              }}
            >
              {l.label}
            </button>
          ))}
        </div>
 
        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: "none",
            background: "none",
            border: "1px solid #ddd",
            borderRadius: 6,
            padding: "6px 10px",
            cursor: "pointer",
            fontSize: 18,
          }}
        >
          ☰
        </button>
      </div>
 
      {menuOpen && (
        <div
          style={{
            background: "#fff",
            borderTop: "1px solid #eee",
            padding: "1rem 2rem",
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          {NAV_LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => { scrollTo(l.id); setMenuOpen(false); }}
              style={{
                background: "none",
                border: "none",
                textAlign: "left",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 15,
                color: "#222",
                padding: "8px 0",
                cursor: "pointer",
                borderBottom: "1px solid #f0f0f0",
              }}
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
 
function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#fff",
        padding: "8rem 2rem 4rem",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage:
            "radial-gradient(circle at 20% 20%, #f5f5f5 1px, transparent 1px), radial-gradient(circle at 80% 80%, #f0f0f0 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          opacity: 0.6,
          pointerEvents: "none",
        }}
      />
 
      <div style={{ position: "relative", zIndex: 1, maxWidth: 760 }}>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 12,
            letterSpacing: "0.2em",
            color: "#888",
            marginBottom: "1.2rem",
            textTransform: "uppercase",
          }}
        >
          Portfolio
        </p>
 
        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(3rem, 8vw, 6rem)",
            fontWeight: 700,
            color: "#111",
            lineHeight: 1.05,
            margin: "0 0 1rem",
            letterSpacing: "-2px",
          }}
        >
          Sahasra Reddy
        </h1>
 
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "clamp(13px, 2vw, 15px)",
            color: "#555",
            letterSpacing: "0.08em",
            marginBottom: "2.5rem",
            fontWeight: 400,
          }}
        >
          Data Engineer &nbsp;·&nbsp; Analytics Engineer &nbsp;·&nbsp; Data Analyst &nbsp;·&nbsp; BI Developer &nbsp;·&nbsp; Software Engineer
        </p>
 
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 16,
            color: "#444",
            lineHeight: 1.75,
            maxWidth: 600,
            margin: "0 auto 3rem",
          }}
        >
          Building reliable data pipelines, meaningful dashboards, and the business context
          that makes both of them matter.
        </p>
 
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          {NAV_LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollTo(l.id)}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                fontWeight: 500,
                padding: "10px 22px",
                borderRadius: 30,
                border: "1.5px solid #222",
                background: "transparent",
                color: "#222",
                cursor: "pointer",
                letterSpacing: "0.03em",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "#111";
                e.target.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "transparent";
                e.target.style.color = "#222";
              }}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
 
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          cursor: "pointer",
          opacity: 0.4,
        }}
        onClick={() => scrollTo("about")}
      >
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: "0.15em", color: "#666" }}>
          SCROLL
        </span>
        <div style={{ width: 1, height: 36, background: "#999" }} />
      </div>
    </section>
  );
}
 
function SectionLabel({ children }) {
  return (
    <p
      style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 11,
        letterSpacing: "0.2em",
        color: "#999",
        textTransform: "uppercase",
        marginBottom: "1rem",
        fontWeight: 500,
      }}
    >
      {children}
    </p>
  );
}
 
function SectionTitle({ children }) {
  return (
    <h2
      style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: "clamp(2rem, 5vw, 3rem)",
        fontWeight: 700,
        color: "#111",
        marginBottom: "2.5rem",
        letterSpacing: "-1px",
        lineHeight: 1.1,
      }}
    >
      {children}
    </h2>
  );
}
 
function Divider() {
  return <div style={{ width: 40, height: 2, background: "#111", marginBottom: "2rem" }} />;
}
 
function About() {
  return (
    <section
      id="about"
      style={{ padding: "6rem 2rem", background: "#fafafa" }}
    >
      <div style={{ maxWidth: 820, margin: "0 auto" }}>
        <SectionLabel>About Me</SectionLabel>
        <Divider />
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "clamp(16px, 2.2vw, 19px)",
            color: "#333",
            lineHeight: 1.9,
            fontWeight: 400,
          }}
        >
          I'm a data engineer and analytics professional with a Master of Science in Information
          Technology and Management (3.94 GPA) and a Bachelor of Business Administration (9.5/10),
          bringing a strong academic foundation in data systems, statistics, cloud computing, and
          business analytics. I work across the full data stack — building ETL pipelines,
          orchestrating workflows, writing advanced SQL, and delivering dashboards that turn raw
          data into decisions stakeholders can actually act on. Beyond the technical work, I'm a
          strong communicator who bridges the gap between engineering and business, equally
          comfortable in a sprint planning session as I am presenting KPIs to a non-technical
          audience. I genuinely love what I do — there's nothing more satisfying than watching a
          well-built pipeline deliver clean, reliable data at scale — and I bring that same energy
          and curiosity to every team I work with. I'm actively open to data engineer, analytics
          engineer, and data analyst roles where I can keep building, keep learning, and keep
          making data useful.
        </p>
      </div>
    </section>
  );
}
 
function Skills() {
  return (
    <section id="skills" style={{ padding: "6rem 2rem", background: "#fff" }}>
      <div style={{ maxWidth: 1060, margin: "0 auto" }}>
        <SectionLabel>Skills</SectionLabel>
        <SectionTitle>Technical Expertise</SectionTitle>
 
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 24,
          }}
        >
          {SKILLS.map((cat) => (
            <div
              key={cat.heading}
              style={{
                border: "1px solid #e8e8e8",
                borderRadius: 12,
                padding: "1.5rem",
                background: "#fff",
              }}
            >
              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 15,
                  fontWeight: 700,
                  color: "#111",
                  marginBottom: "1rem",
                  paddingBottom: "0.75rem",
                  borderBottom: "1px solid #eee",
                }}
              >
                {cat.heading}
              </h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {cat.items.map((item) => (
                  <li
                    key={item}
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 13.5,
                      color: "#444",
                      padding: "5px 0",
                      borderBottom: "1px solid #f5f5f5",
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <span style={{ width: 4, height: 4, borderRadius: "50%", background: "#111", flexShrink: 0 }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
 
function Experience() {
  return (
    <section id="experience" style={{ padding: "6rem 2rem", background: "#fafafa" }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <SectionLabel>Experience</SectionLabel>
        <SectionTitle>Work History</SectionTitle>
 
        <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
          {EXPERIENCE.map((exp) => (
            <div key={exp.title}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: 8,
                  marginBottom: "1.25rem",
                }}
              >
                <div>
                  <h3
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: 22,
                      fontWeight: 700,
                      color: "#111",
                      margin: 0,
                    }}
                  >
                    {exp.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 14,
                      color: "#555",
                      margin: "4px 0 0",
                    }}
                  >
                    {exp.company} &nbsp;·&nbsp; {exp.location}
                  </p>
                </div>
                <span
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 12,
                    color: "#888",
                    background: "#f0f0f0",
                    padding: "4px 12px",
                    borderRadius: 20,
                    whiteSpace: "nowrap",
                  }}
                >
                  {exp.period}
                </span>
              </div>
 
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                {exp.bullets.map((b, i) => (
                  <li
                    key={i}
                    style={{
                      display: "flex",
                      gap: 14,
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 15,
                      color: "#333",
                      lineHeight: 1.75,
                    }}
                  >
                    <span style={{ marginTop: 8, width: 5, height: 5, borderRadius: "50%", background: "#111", flexShrink: 0 }} />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
 
function ProjectCard({ project }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      style={{
        border: "1px solid #e0e0e0",
        borderRadius: 14,
        overflow: "hidden",
        background: "#fff",
      }}
    >
      <div style={{ padding: "2rem" }}>
        <h3
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(18px, 3vw, 24px)",
            fontWeight: 700,
            color: "#111",
            margin: "0 0 1.5rem",
            lineHeight: 1.3,
          }}
        >
          {project.title}
        </h3>
 
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {[
            { label: "The Problem", text: project.problem },
            { label: "The Approach", text: project.approach },
            { label: "Business Value", text: project.output },
          ].map(({ label, text }) => (
            <div key={label}>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 11,
                  letterSpacing: "0.15em",
                  color: "#999",
                  textTransform: "uppercase",
                  marginBottom: 6,
                  fontWeight: 500,
                }}
              >
                {label}
              </p>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 15,
                  color: "#333",
                  lineHeight: 1.8,
                  margin: 0,
                }}
              >
                {text}
              </p>
            </div>
          ))}
        </div>
 
        <div style={{ marginTop: "1.75rem" }}>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 11,
              letterSpacing: "0.15em",
              color: "#999",
              textTransform: "uppercase",
              marginBottom: 10,
              fontWeight: 500,
            }}
          >
            Tech Stack
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {project.stack.map((t) => (
              <span
                key={t}
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 12,
                  color: "#222",
                  background: "#f2f2f2",
                  border: "1px solid #e0e0e0",
                  padding: "4px 12px",
                  borderRadius: 20,
                  fontWeight: 500,
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
 
        <div style={{ marginTop: "1.75rem", display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 13,
              fontWeight: 600,
              padding: "10px 22px",
              borderRadius: 30,
              border: "1.5px solid #111",
              background: "#111",
              color: "#fff",
              textDecoration: "none",
              letterSpacing: "0.03em",
              transition: "all 0.2s",
            }}
          >
            GitHub →
          </a>
          <button
            onClick={() => setOpen(!open)}
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 13,
              fontWeight: 500,
              padding: "10px 22px",
              borderRadius: 30,
              border: "1.5px solid #ccc",
              background: "transparent",
              color: "#444",
              cursor: "pointer",
              letterSpacing: "0.03em",
            }}
          >
            {open ? "Hide Architecture ↑" : "View Architecture ↓"}
          </button>
        </div>
      </div>
 
      {open && (
        <div
          style={{
            background: "#111",
            padding: "1.5rem 2rem",
            borderTop: "1px solid #222",
          }}
        >
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 11,
              letterSpacing: "0.2em",
              color: "#777",
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            Architecture Diagram
          </p>
          <pre
            style={{
              fontFamily: "'Courier New', monospace",
              fontSize: 12,
              color: "#ccc",
              lineHeight: 1.8,
              margin: 0,
              overflowX: "auto",
              whiteSpace: "pre",
            }}
          >
            {project.architecture}
          </pre>
        </div>
      )}
    </div>
  );
}
 
function Projects() {
  return (
    <section id="projects" style={{ padding: "6rem 2rem", background: "#fff" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <SectionLabel>Projects</SectionLabel>
        <SectionTitle>Case Studies</SectionTitle>
        <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          {PROJECTS.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
 
function Education() {
  return (
    <section id="education" style={{ padding: "6rem 2rem", background: "#fafafa" }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <SectionLabel>Education</SectionLabel>
        <SectionTitle>Academic Background</SectionTitle>
        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          {EDUCATION.map((e) => (
            <div
              key={e.degree}
              style={{
                border: "1px solid #e5e5e5",
                borderRadius: 12,
                padding: "2rem",
                background: "#fff",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 8,
                  marginBottom: "0.75rem",
                }}
              >
                <h3
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 20,
                    fontWeight: 700,
                    color: "#111",
                    margin: 0,
                    flex: 1,
                    minWidth: 200,
                  }}
                >
                  {e.degree}
                </h3>
                <span
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 12,
                    background: "#111",
                    color: "#fff",
                    padding: "4px 14px",
                    borderRadius: 20,
                    whiteSpace: "nowrap",
                    alignSelf: "flex-start",
                  }}
                >
                  {e.gpa}
                </span>
              </div>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 14,
                  color: "#555",
                  margin: "0 0 4px",
                }}
              >
                {e.university} &nbsp;·&nbsp; {e.date}
              </p>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 13.5,
                  color: "#777",
                  margin: "12px 0 0",
                  lineHeight: 1.7,
                }}
              >
                <strong style={{ color: "#444", fontWeight: 600 }}>Coursework:</strong> {e.coursework}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
 
function Certifications() {
  return (
    <section id="certifications" style={{ padding: "6rem 2rem", background: "#fff" }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <SectionLabel>Certifications</SectionLabel>
        <SectionTitle>Credentials</SectionTitle>
        <div
          style={{
            border: "1px solid #e5e5e5",
            borderRadius: 12,
            padding: "2rem",
            background: "#fff",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div>
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 20,
                fontWeight: 700,
                color: "#111",
                margin: "0 0 6px",
              }}
            >
              Advanced Data Analytics Certification
            </h3>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 14,
                color: "#555",
                margin: "0 0 6px",
              }}
            >
              Udemy
            </p>
            <p
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: 12,
                color: "#999",
                margin: 0,
              }}
            >
              Credential ID: UC-5b5468fd-724c-4811-94d3-0896cfa4e17d
            </p>
          </div>
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 12,
              background: "#f0f0f0",
              color: "#444",
              padding: "6px 16px",
              borderRadius: 20,
              fontWeight: 500,
            }}
          >
            Verified ✓
          </span>
        </div>
      </div>
    </section>
  );
}
 
function Contact() {
  return (
    <section id="contact" style={{ padding: "6rem 2rem", background: "#111" }}>
      <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 11,
            letterSpacing: "0.2em",
            color: "#666",
            textTransform: "uppercase",
            marginBottom: "1rem",
          }}
        >
          Contact
        </p>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 700,
            color: "#fff",
            marginBottom: "1rem",
            letterSpacing: "-1px",
          }}
        >
          Let's Work Together
        </h2>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 16,
            color: "#aaa",
            lineHeight: 1.8,
            marginBottom: "2.5rem",
          }}
        >
          I'm actively open to data engineer, analytics engineer, data analyst, and BI developer
          roles. If you're building something data-driven and need someone who can own it end to
          end, I'd love to connect.
        </p>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 15,
            color: "#ccc",
            marginBottom: "2rem",
          }}
        >
          sahasrareddy@crispmails.com &nbsp;·&nbsp; (940) 843-1981
        </p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <a
            href="mailto:sahasrareddy@crispmails.com"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 14,
              fontWeight: 600,
              padding: "12px 32px",
              borderRadius: 30,
              border: "1.5px solid #fff",
              background: "#fff",
              color: "#111",
              textDecoration: "none",
              letterSpacing: "0.03em",
            }}
          >
            Contact Me
          </a>
          <a
            href="/resume.pdf"
            download
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 14,
              fontWeight: 600,
              padding: "12px 32px",
              borderRadius: 30,
              border: "1.5px solid #555",
              background: "transparent",
              color: "#ccc",
              textDecoration: "none",
              letterSpacing: "0.03em",
            }}
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}
 
function Footer() {
  return (
    <footer
      style={{
        background: "#0a0a0a",
        borderTop: "1px solid #1a1a1a",
        padding: "1.5rem 2rem",
        textAlign: "center",
      }}
    >
      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 12,
          color: "#444",
          margin: 0,
        }}
      >
        © {new Date().getFullYear()} Sahasra Reddy Chinthakunta &nbsp;·&nbsp; All rights reserved
      </p>
    </footer>
  );
}
 
export default function App() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500;600&family=DM+Mono&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #fff; }
        @media (max-width: 700px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
      <NavBar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Certifications />
      <Contact />
      <Footer />
    </>
  );
}
 