const experiences = [
  {
    company: "Vitol",
    role: "Business Analyst",
    period: "Nov 2022 – Present",
    location: "Geneva, Switzerland",
    highlights: [
      "Redesigned the operational reporting system and architecture of the Oracle operational stack.",
      "Improved and supported exposure calculation modules within the ERP for the risk team.",
      "Led and supported QlikSense BI solutions to keep decision-makers aligned in real time.",
    ],
  },
  {
    company: "Vitol",
    role: "Business Intelligence Specialist",
    period: "Nov 2020 – Oct 2022",
    location: "Geneva, Switzerland",
    highlights: [
      "Enhanced and modernized QlikView/QlikSense applications used across trading and operations.",
      "Designed new dashboards that unlocked faster decisions and better KPI visibility.",
    ],
  },
  {
    company: "Revlon",
    role: "Business System Analyst",
    period: "Jun 2013 – Oct 2020",
    location: "Geneva Area, Switzerland",
    highlights: [
      "Drove BI projects for international markets, from user requirements to delivery.",
      "Built dashboards with MicroStrategy, OBIEE analyses, and BI Publisher reports.",
      "Managed QlikView for UK operations and built SAP BODS ETL flows.",
    ],
  },
  {
    company: "HSBC Private Bank",
    role: "Senior Technical Analyst",
    period: "Jul 2012 – May 2013",
    location: "Geneva, Switzerland",
    highlights: [
      "Refactored and stabilized SSIS flows, reducing reject rates and improving reliability.",
      "Developed new ETL flows and QlikView screens to streamline reporting.",
    ],
  },
  {
    company: "Business & Decision Switzerland",
    role: "BI Senior Consultant / Project Manager",
    period: "Feb 2005 – Dec 2010",
    location: "Switzerland",
    highlights: [
      "Managed multi-consultant teams delivering data warehousing and reporting programs.",
      "Designed datamarts for retail banking and led TALEND-based ETL projects.",
      "Provided Cognos and DataStage expertise for pharma and banking clients.",
    ],
  },
];

const projects = [
  {
    title: "Operational Reporting Redesign",
    company: "Vitol",
    summary:
      "Re-architected operational reporting and exposure calculations, ensuring risk and trading teams share a single, reliable source of truth.",
    tags: ["Oracle", "ERP", "Risk", "Governance"],
  },
  {
    title: "Enterprise BI Suite",
    company: "Revlon",
    summary:
      "Led BI delivery across international markets with MicroStrategy dashboards, OBIEE analyses, BI Publisher reporting, and SAP BODS data flows.",
    tags: ["MicroStrategy", "OBIEE", "BI Publisher", "SAP BODS"],
  },
  {
    title: "Retail Banking Datamarts",
    company: "Credit Agricole",
    summary:
      "Designed datamarts and managed TALEND ETL teams to elevate reporting agility and compliance for retail banking.",
    tags: ["Datamarts", "TALEND", "Cognos", "Data Quality"],
  },
];

const skillGroups = [
  {
    title: "Reporting & Analytics",
    items: [
      "Power BI (certified)",
      "QlikSense & QlikView",
      "Cognos (incl. OLAP)",
      "MicroStrategy",
      "Oracle BI / OBIEE",
      "BI Publisher",
    ],
  },
  {
    title: "Data & Modeling",
    items: [
      "Data warehousing design",
      "Oracle & SQL Server",
      "Datamart architecture",
      "Requirements mapping",
    ],
  },
  {
    title: "ETL & Pipelines",
    items: [
      "SSIS",
      "SAP BODS / BODI",
      "Informatica",
      "IBM DataStage",
      "TALEND (team lead)",
    ],
  },
  {
    title: "Collaboration",
    items: [
      "Stakeholder facilitation",
      "Agile delivery",
      "Solution architecture",
      "Production support leadership",
    ],
  },
];

const languages = [
  "English (Full Professional)",
  "Chinese (Elementary)",
  "French (Native)",
];

const certifications = [
  "Power BI certification (Sept 2020)",
  "R Programming",
  "Reproducible Research",
  "Regression Models",
  "The Data Scientist’s Toolbox",
  "Getting and Cleaning Data",
];

const education = [
  {
    school: "Université de Technologie de Troyes",
    credential: "Engineering degree, IT",
    period: "2000 – 2005",
  },
  {
    school: "California State University, Chico",
    credential: "Junior year, IT / CS / Management",
    period: "2003 – 2004",
  },
];

const contactLinks = [
  {
    label: "Email",
    href: "mailto:alegoubin.public@gmail.com",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/arnaud-legoubin",
  },
  {
    label: "Download profile (PDF)",
    href: "/Arnaud-Legoubin-LinkedIn.pdf",
  },
  {
    label: "Call",
    href: "tel:+41795720455",
  },
];

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium tracking-wide text-slate-100">
      {children}
    </span>
  );
}

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-gray-950 to-slate-900 text-slate-50">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,197,94,0.12),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(59,130,246,0.12),transparent_35%),radial-gradient(circle_at_80%_80%,rgba(236,72,153,0.12),transparent_35%)]" />

      <main className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6 py-14 md:py-20">
        <section className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-emerald-300">
              <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1">
                Business Intelligence
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-slate-200">
                Quality • Efficiency • Creativity
              </span>
            </div>
            <div className="space-y-3">
              <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
                Arnaud Legoubin
              </h1>
              <p className="text-lg font-medium text-slate-200">
                Business Analyst at Vitol · Geneva Metropolitan Area
              </p>
              <p className="max-w-2xl text-base text-slate-300">
                Specialized in enterprise Business Intelligence and operational reporting.
                I connect stakeholder needs with robust data architectures, delivering
                dashboards and data products that decision-makers trust under pressure.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {contactLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-100 shadow-[0_10px_40px_-20px_rgba(16,185,129,0.8)] transition hover:-translate-y-0.5 hover:border-emerald-300 hover:text-emerald-50"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-300">Current focus</p>
                <p className="text-xl font-semibold text-emerald-100">
                  Operational BI & Risk Reporting
                </p>
              </div>
              <div className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-100">
                15+ yrs
              </div>
            </div>
            <ul className="mt-4 space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Architecting BI stacks that keep trading, risk, and finance aligned.
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Translating complex requirements into dashboards that ship fast without
                sacrificing quality.
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Coaching teams on data governance, data quality, and delivery discipline.
              </li>
            </ul>
          </div>
        </section>

        <section className="grid gap-6 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur md:grid-cols-3">
          <div className="col-span-2 space-y-3">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
              About
            </p>
            <p className="text-lg text-slate-100">
              I thrive where complex data meets urgent decisions. My background spans
              pharma, FMCG, banking, and energy—consistently delivering BI programs on
              time while safeguarding data quality. Nimble, communicative, and proactive,
              I make sure stakeholders stay aligned and dashboards stay trusted.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 md:justify-end">
            {["Data-first mindset", "Stakeholder-led design", "Delivery discipline"].map(
              (item) => (
                <Chip key={item}>{item}</Chip>
              ),
            )}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-white">Portfolio</h2>
            <Chip>Selected work</Chip>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <div
                key={project.title}
                className="group h-full rounded-2xl border border-white/10 bg-white/5 p-5 shadow-xl transition hover:-translate-y-1 hover:border-emerald-300/60 hover:bg-white/[0.07]"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm uppercase tracking-[0.18em] text-slate-300">
                    {project.company}
                  </p>
                  <span className="h-2 w-2 rounded-full bg-emerald-400/70 group-hover:bg-emerald-300" />
                </div>
                <h3 className="mt-3 text-xl font-semibold text-white">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  {project.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Chip key={tag}>{tag}</Chip>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-white">Skills</h2>
            <Chip>Trusted toolset</Chip>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur"
              >
                <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
                  {group.title}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Chip key={item}>{item}</Chip>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-xl">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
                Languages
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {languages.map((lang) => (
                  <Chip key={lang}>{lang}</Chip>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-xl">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
                Certifications
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {certifications.map((cert) => (
                  <Chip key={cert}>{cert}</Chip>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-white">Experience</h2>
            <Chip>Enterprise delivery</Chip>
          </div>
          <div className="space-y-4">
            {experiences.map((experience) => (
              <div
                key={`${experience.company}-${experience.role}-${experience.period}`}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-xl"
              >
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.18em] text-slate-300">
                      {experience.company}
                    </p>
                    <h3 className="text-xl font-semibold text-white">
                      {experience.role}
                    </h3>
                  </div>
                  <div className="text-sm font-semibold text-emerald-100 md:text-right">
                    <p>{experience.period}</p>
                    <p className="text-slate-300">{experience.location}</p>
                  </div>
                </div>
                <ul className="mt-3 space-y-2 text-sm text-slate-200">
                  {experience.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 shadow-xl md:grid-cols-2">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold text-white">Education</h2>
            {education.map((item) => (
              <div key={item.school} className="rounded-xl border border-white/5 bg-white/5 p-4">
                <p className="text-sm uppercase tracking-[0.18em] text-slate-300">
                  {item.period}
                </p>
                <p className="text-lg font-semibold text-white">{item.school}</p>
                <p className="text-sm text-slate-200">{item.credential}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col justify-between gap-4 rounded-xl border border-emerald-300/30 bg-gradient-to-br from-emerald-500/15 via-emerald-500/10 to-emerald-500/5 p-5 shadow-[0_20px_80px_-40px_rgba(16,185,129,0.9)]">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-emerald-200">
                Ready for impact
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-white">
                Let&apos;s build the next generation of BI together.
              </h3>
              <p className="mt-2 text-sm text-emerald-50/80">
                I blend architecture, delivery, and stakeholder coaching so teams can move
                faster on trusted data.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {["Architecture", "Data Quality", "Decision Intelligence", "Leadership"].map(
                (item) => (
                  <Chip key={item}>{item}</Chip>
                ),
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
