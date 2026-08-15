import { useMemo, useState } from "react";
import "./styles.css";

const categories = [
  {
    name: "Material & Energy Balances",
    icon: "⚖️",
    description:
      "Mass balances, energy balances, stoichiometry and process calculations.",
  },
  {
    name: "Thermodynamics",
    icon: "🌡️",
    description:
      "Properties, energy, entropy, phase equilibria and thermodynamic systems.",
  },
  {
    name: "Fluid Mechanics",
    icon: "💧",
    description:
      "Fluid flow, pressure drop, pumps, piping and momentum balances.",
  },
  {
    name: "Heat Transfer",
    icon: "🔥",
    description:
      "Conduction, convection, radiation and heat exchanger design.",
  },
  {
    name: "Mass Transfer & Separations",
    icon: "🧪",
    description:
      "Distillation, absorption, extraction, membranes and mass transfer.",
  },
  {
    name: "Reaction Engineering",
    icon: "⚛️",
    description:
      "Reaction kinetics, reactor design, equilibrium and catalysis.",
  },
  {
    name: "Process Control",
    icon: "🎛️",
    description:
      "Dynamics, feedback control, instrumentation and process automation.",
  },
  {
    name: "Process Design",
    icon: "🏭",
    description:
      "Flowsheets, equipment, process simulation and plant design.",
  },
  {
    name: "Chemistry",
    icon: "⚗️",
    description:
      "General, organic, physical and analytical chemistry.",
  },
  {
    name: "Mathematics",
    icon: "∫",
    description:
      "Calculus, differential equations, linear algebra and numerical methods.",
  },
  {
    name: "Physics",
    icon: "🔭",
    description:
      "Mechanics, electricity, thermodynamics and engineering physics.",
  },
  {
    name: "Statistics",
    icon: "📈",
    description:
      "Probability, statistics, data analysis and experimental design.",
  },
  {
    name: "MATLAB",
    icon: "📊",
    description:
      "MATLAB, Simulink and computational chemical engineering.",
  },
  {
    name: "Programming",
    icon: "💻",
    description:
      "Python, numerical programming, data analysis and engineering computation.",
  },
  {
    name: "Process Simulation",
    icon: "🖥️",
    description:
      "Process simulation, modelling and flowsheet development.",
  },
  {
    name: "Materials Science",
    icon: "🔬",
    description:
      "Materials, properties, polymers, metals and engineering materials.",
  },
  {
    name: "Safety & Environment",
    icon: "🦺",
    description:
      "Process safety, HAZOP, environmental engineering and sustainability.",
  },
  {
    name: "Engineering Economics",
    icon: "💰",
    description:
      "Economic analysis, costing, profitability and project decisions.",
  },
  {
    name: "Biochemical Engineering",
    icon: "🧬",
    description:
      "Bioprocesses, fermentation, biotechnology and biological systems.",
  },
  {
    name: "Petroleum & Energy",
    icon: "⛽",
    description:
      "Oil, gas, energy systems and petroleum-related processing.",
  },
  {
    name: "Professional Development",
    icon: "👷",
    description:
      "Careers, internships, societies, networking and engineering practice.",
  },
  {
    name: "FE & Exam Preparation",
    icon: "📝",
    description:
      "FE Chemical preparation, practice and examination resources.",
  },
];

const resources = [
  {
    title: "LearnChemE",
    category: "Core Resources",
    type: "Resource Hub",
    description:
      "A large collection of chemical engineering screencasts, simulations, self-study modules and course resources.",
    tags: ["ChemE", "Learning", "Simulations"],
    url: "https://learncheme.com/",
    featured: true,
  },
  {
    title: "LearnChemE Course Overview",
    category: "Core Resources",
    type: "Course Library",
    description:
      "Chemical engineering resources organized by subject and course.",
    tags: ["Courses", "ChemE"],
    url: "https://learncheme.com/course-overview/",
    featured: true,
  },
  {
    title: "LearnChemE Simulations",
    category: "Core Resources",
    type: "Interactive",
    description:
      "Interactive simulations covering major chemical engineering topics.",
    tags: ["Simulation", "Practice"],
    url: "https://learncheme.com/simulations/",
    featured: true,
  },
  {
    title: "Material & Energy Balances",
    category: "Material & Energy Balances",
    type: "Study",
    description:
      "Resources covering material and energy balance concepts.",
    tags: ["Balances", "Stoichiometry"],
    url: "https://learncheme.com/screencasts/material-and-energy-balances/",
  },
  {
    title: "Thermodynamics Resources",
    category: "Thermodynamics",
    type: "Study",
    description:
      "Chemical engineering thermodynamics resources, tutorials and examples.",
    tags: ["Thermo", "Equilibrium"],
    url: "https://learncheme.com/screencasts/thermodynamics/",
  },
  {
    title: "MIT Chemical Engineering Thermodynamics",
    category: "Thermodynamics",
    type: "Course",
    description:
      "MIT OpenCourseWare material for Chemical Engineering Thermodynamics.",
    tags: ["MIT", "Thermo"],
    url: "https://ocw.mit.edu/courses/10-40-chemical-engineering-thermodynamics-fall-2003/",
  },
  {
    title: "Fluid Mechanics",
    category: "Fluid Mechanics",
    type: "Study",
    description:
      "Chemical engineering fluid mechanics tutorials and learning resources.",
    tags: ["Fluids", "Flow"],
    url: "https://learncheme.com/screencasts/fluid-mechanics/",
  },
  {
    title: "Heat Transfer",
    category: "Heat Transfer",
    type: "Study",
    description:
      "Resources covering conduction, convection, radiation and heat transfer.",
    tags: ["Heat", "Equipment"],
    url: "https://learncheme.com/screencasts/heat-transfer/",
  },
  {
    title: "Separations & Mass Transfer",
    category: "Mass Transfer & Separations",
    type: "Study",
    description:
      "Resources for distillation, absorption, extraction and other separation processes.",
    tags: ["Mass Transfer", "Separations"],
    url: "https://learncheme.com/screencasts/separations-mass-transfer/",
  },
  {
    title: "Reaction Engineering",
    category: "Reaction Engineering",
    type: "Study",
    description:
      "Kinetics and reactor design resources for chemical engineers.",
    tags: ["Kinetics", "Reactors"],
    url: "https://learncheme.com/screencasts/kinetics-reactor-design/",
  },
  {
    title: "MIT Chemical & Biological Reaction Engineering",
    category: "Reaction Engineering",
    type: "Course",
    description:
      "MIT course material covering chemical and biological reaction engineering.",
    tags: ["MIT", "Reactors"],
    url: "https://ocw.mit.edu/courses/10-37-chemical-and-biological-reaction-engineering-spring-2007/",
  },
  {
    title: "Process Control",
    category: "Process Control",
    type: "Study",
    description:
      "Process dynamics, control and instrumentation learning resources.",
    tags: ["Control", "Dynamics"],
    url: "https://learncheme.com/screencasts/process-control/",
  },
  {
    title: "Process Design",
    category: "Process Design",
    type: "Study",
    description:
      "Chemical engineering process design learning resources.",
    tags: ["Design", "Flowsheets"],
    url: "https://learncheme.com/screencasts/process-design/",
  },
  {
    title: "MATLAB Documentation",
    category: "MATLAB",
    type: "Documentation",
    description:
      "Official MATLAB documentation for functions, programming and numerical work.",
    tags: ["MATLAB", "Programming"],
    url: "https://www.mathworks.com/help/matlab/",
  },
  {
    title: "MATLAB Tutorials",
    category: "MATLAB",
    type: "Tutorial",
    description:
      "Official tutorials for learning MATLAB from the basics.",
    tags: ["MATLAB", "Beginner"],
    url: "https://www.mathworks.com/support/learn-with-matlab-tutorials.html",
  },
  {
    title: "Engineering Mathematics",
    category: "Mathematics",
    type: "Study",
    description:
      "Engineering mathematics resources including calculus and numerical methods.",
    tags: ["Math", "Calculus"],
    url: "https://learncheme.com/screencasts/engineering-mathematics/",
  },
  {
    title: "Engineering Computing",
    category: "Programming",
    type: "Study",
    description:
      "Computational tools and programming resources for chemical engineers.",
    tags: ["Computing", "Programming"],
    url: "https://learncheme.com/screencasts/engineering-computing/",
  },
  {
    title: "Statistics for Engineers",
    category: "Statistics",
    type: "Study",
    description:
      "Statistics and probability resources relevant to engineering students.",
    tags: ["Statistics", "Probability"],
    url: "https://learncheme.com/screencasts/statistics/",
  },
  {
    title: "Materials Science",
    category: "Materials Science",
    type: "Study",
    description:
      "Materials science learning resources relevant to chemical engineering.",
    tags: ["Materials", "Engineering"],
    url: "https://learncheme.com/screencasts/materials-science/",
  },
  {
    title: "Physical Chemistry",
    category: "Chemistry",
    type: "Study",
    description:
      "Physical chemistry resources for understanding chemical engineering fundamentals.",
    tags: ["Chemistry", "Physical Chem"],
    url: "https://learncheme.com/screencasts/physical-chemistry/",
  },
  {
    title: "FE Chemical Exam Review",
    category: "FE & Exam Preparation",
    type: "Exam Prep",
    description:
      "LearnChemE resources for FE Chemical exam preparation.",
    tags: ["FE", "Exam"],
    url: "https://learncheme.com/screencasts/fe-review/",
    featured: true,
  },
  {
    title: "AIChE",
    category: "Professional Development",
    type: "Organization",
    description:
      "The American Institute of Chemical Engineers and its professional resources.",
    tags: ["AIChE", "Career"],
    url: "https://www.aiche.org/",
  },
  {
    title: "AIChE Student Resources",
    category: "Professional Development",
    type: "Professional",
    description:
      "Professional development and Chemical Engineering community resources.",
    tags: ["Students", "Career"],
    url: "https://www.aiche.org/community/students",
  },
];

function App() {
  const [page, setPage] = useState("home");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const filteredResources = useMemo(() => {
    const query = search.toLowerCase().trim();

    return resources.filter((resource) => {
      const categoryMatch =
        !category ||
        resource.category === category ||
        resource.tags.includes(category);

      const searchMatch =
        !query ||
        resource.title.toLowerCase().includes(query) ||
        resource.description.toLowerCase().includes(query) ||
        resource.category.toLowerCase().includes(query) ||
        resource.tags.some((tag) =>
          tag.toLowerCase().includes(query)
        );

      return categoryMatch && searchMatch;
    });
  }, [search, category]);

  const goHome = () => {
    setPage("home");
    setCategory("");
    setSearch("");
    setMenuOpen(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const openResources = (selected = "") => {
    setPage("resources");
    setCategory(selected);
    setMenuOpen(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="navbar">
        <button className="brand" onClick={goHome}>
          <span className="brand-symbol">⚗</span>

          <span>
            <strong>STEM Study Resources</strong>
            <small>Chemical Engineering Hub</small>
          </span>
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <button onClick={goHome}>Home</button>

          <button onClick={() => openResources()}>
            Resources
          </button>

          <button
            onClick={() => {
              setPage("about");
              setMenuOpen(false);

              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
          >
            About
          </button>
        </nav>

        <div className="nav-actions">
          <button
            className="theme-button"
            onClick={() => setDarkMode(!darkMode)}
            title="Toggle theme"
          >
            {darkMode ? "☀" : "☾"}
          </button>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>
      </header>

      {page === "home" && (
        <main>
          <section className="hero">
            <div className="hero-content">
              <div className="eyebrow">
                CHEMICAL ENGINEERING • STUDY • BUILD • GROW
              </div>

              <h1>
                Your Chemical Engineering
                <span> resource library.</span>
              </h1>

              <p>
                Find the courses, tutorials, simulations, software,
                exam preparation and study resources you need —
                all in one place.
              </p>

              <div className="hero-actions">
                <button
                  className="primary-button"
                  onClick={() => openResources()}
                >
                  Explore resources <span>→</span>
                </button>

                <button
                  className="secondary-button"
                  onClick={() =>
                    document
                      .getElementById("subjects")
                      ?.scrollIntoView({
                        behavior: "smooth",
                      })
                  }
                >
                  Browse subjects
                </button>
              </div>

              <div className="hero-stats">
                <div>
                  <strong>{categories.length}+</strong>
                  <span>Subject areas</span>
                </div>

                <div>
                  <strong>{resources.length}+</strong>
                  <span>Resources</span>
                </div>

                <div>
                  <strong>100%</strong>
                  <span>Student focused</span>
                </div>
              </div>
            </div>

            <ChemicalVisual />
          </section>

          <section className="search-section">
            <div className="search-box">
              <span>⌕</span>

              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage("resources");
                }}
                placeholder="Search Chemical Engineering resources..."
              />

              {search && (
                <button onClick={() => setSearch("")}>
                  ×
                </button>
              )}
            </div>
          </section>

          <section className="section" id="subjects">
            <div className="section-heading">
              <div>
                <span className="eyebrow">
                  EXPLORE THE HUB
                </span>

                <h2>
                  Everything ChemE students need.
                </h2>
              </div>

              <button
                className="text-button"
                onClick={() => openResources()}
              >
                View all →
              </button>
            </div>

            <div className="category-grid">
              {categories.map((item) => (
                <button
                  className="category-card"
                  key={item.name}
                  onClick={() => openResources(item.name)}
                >
                  <span className="category-icon">
                    {item.icon}
                  </span>

                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                  </div>

                  <span className="card-arrow">
                    ↗
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section className="section">
            <div className="section-heading">
              <div>
                <span className="eyebrow">
                  HANDPICKED
                </span>

                <h2>Start here.</h2>
              </div>
            </div>

            <div className="resource-grid">
              {resources
                .filter((resource) => resource.featured)
                .map((resource) => (
                  <ResourceCard
                    resource={resource}
                    key={resource.title}
                  />
                ))}
            </div>
          </section>

          <section className="original-credit">
            <div className="credit-symbol">
              ♡
            </div>

            <div>
              <span className="eyebrow">
                ORIGINAL RESOURCE HUB
              </span>

              <h2>
                Created by @LeeleeChemE and friends ♡
              </h2>

              <p>
                This project was inspired by the original STEM
                Study Resources collection. The new hub is an
                independent redesign focused on improving
                organization, navigation and accessibility.
              </p>
            </div>
          </section>
        </main>
      )}

      {page === "resources" && (
        <main className="resources-page">
          <section className="page-heading">
            <span className="eyebrow">
              RESOURCE LIBRARY
            </span>

            <h1>
              {category ||
                "All Chemical Engineering Resources"}
            </h1>

            <p>
              {category
                ? categories.find(
                    (item) => item.name === category
                  )?.description ||
                  "Resources related to this area of Chemical Engineering."
                : "Search and explore the complete Chemical Engineering resource library."}
            </p>
          </section>

          <div className="search-box resource-search">
            <span>⌕</span>

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search this library..."
            />

            {search && (
              <button onClick={() => setSearch("")}>
                ×
              </button>
            )}
          </div>

          <div className="filter-row">
            <button
              className={
                !category
                  ? "filter active"
                  : "filter"
              }
              onClick={() => setCategory("")}
            >
              All
            </button>

            {categories.map((item) => (
              <button
                className={
                  category === item.name
                    ? "filter active"
                    : "filter"
                }
                key={item.name}
                onClick={() => setCategory(item.name)}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="results-count">
            Showing{" "}
            <strong>
              {filteredResources.length}
            </strong>{" "}
            resources
          </div>

          <section className="resource-grid large">
            {filteredResources.length ? (
              filteredResources.map((resource) => (
                <ResourceCard
                  resource={resource}
                  key={resource.title}
                />
              ))
            ) : (
              <div className="empty-state">
                <div>⌕</div>

                <h2>No resources found</h2>

                <p>
                  Try another search term or select a
                  different category.
                </p>
              </div>
            )}
          </section>
        </main>
      )}

      {page === "about" && (
        <main className="about-page">
          <section className="page-heading">
            <span className="eyebrow">ABOUT</span>

            <h1>
              A better way to find Chemical Engineering
              resources.
            </h1>

            <p>
              The goal is simple: reduce the time students
              spend searching through scattered links and make
              useful learning material easier to discover.
            </p>
          </section>

          <section className="about-grid">
            <AboutCard
              number="01"
              title="Organized"
              text="Resources are separated into the actual subject areas Chemical Engineering students encounter."
            />

            <AboutCard
              number="02"
              title="Searchable"
              text="Find resources by topic, subject, tool or keyword instead of digging through a huge list."
            />

            <AboutCard
              number="03"
              title="Student focused"
              text="The hub prioritizes learning, practice, software, exams and professional development."
            />
          </section>
        </main>
      )}

      <footer>
        <div className="footer-main">
          <div className="footer-logo">
            <span className="brand-symbol">⚗</span>

            <strong>STEM Study Resources</strong>
          </div>

          <p>
            An independent Chemical Engineering student
            resource hub.
          </p>
        </div>

        <div className="footer-links">
          <button onClick={goHome}>
            Home
          </button>

          <button onClick={() => openResources()}>
            Resources
          </button>

          <button
            onClick={() => {
              setPage("about");

              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
          >
            About
          </button>
        </div>

        <div className="footer-credit">
          <span>
            Created by @LeeleeChemE and friends ♡
          </span>

          <span>
            Independent redesign •{" "}
            {new Date().getFullYear()}
          </span>
        </div>
      </footer>
    </div>
  );
}

function ChemicalVisual() {
  return (
    <div className="chemical-visual">
      <div className="visual-grid" />

      <div className="floating-particle particle-one">
        +
      </div>

      <div className="floating-particle particle-two">
        −
      </div>

      <div className="floating-particle particle-three">
        e⁻
      </div>

      <div className="floating-particle particle-four">
        H₂O
      </div>

      <div className="molecule">
        <div className="bond bond-one" />
        <div className="bond bond-two" />
        <div className="bond bond-three" />
        <div className="bond bond-four" />

        <div className="atom atom-center">
          CH₄
        </div>

        <div className="atom atom-top">
          H
        </div>

        <div className="atom atom-right">
          H
        </div>

        <div className="atom atom-bottom">
          H
        </div>

        <div className="atom atom-left">
          H
        </div>
      </div>

      <div className="formula formula-one">
        PV = nRT
      </div>

      <div className="formula formula-two">
        ΔG = ΔH − TΔS
      </div>

      <div className="formula formula-three">
        Q = mCpΔT
      </div>

      <div className="visual-label">
        <span>CHEMICAL</span>
        <strong>ENGINEERING</strong>
      </div>
    </div>
  );
}

function ResourceCard({ resource }) {
  return (
    <article className="resource-card">
      <div className="resource-top">
        <span className="resource-type">
          {resource.type}
        </span>

        <span className="external">
          ↗
        </span>
      </div>

      <h3>{resource.title}</h3>

      <p>{resource.description}</p>

      <div className="tags">
        {resource.tags.map((tag) => (
          <span key={tag}>
            {tag}
          </span>
        ))}
      </div>

      {/*
        IMPORTANT:
        There is NO target="_blank" here.

        The external resource therefore opens in the
        SAME TAB. The user's browser back button will
        return them to this website.
      */}
      <a
        href={resource.url}
        className="resource-link"
      >
        Visit resource <span>→</span>
      </a>
    </article>
  );
}

function AboutCard({
  number,
  title,
  text,
}) {
  return (
    <div className="about-card">
      <span>{number}</span>

      <h2>{title}</h2>

      <p>{text}</p>
    </div>
  );
}

export default App;