import Link from "next/link";

const projects = [
  {
    id: 1,
    title: "Color Palette Generator",
    description: "Generate beautiful color palettes for your next project with one click.",
    author: "alice",
    tags: ["design", "tools"],
    likes: 142,
  },
  {
    id: 2,
    title: "Markdown to PDF",
    description: "Convert Markdown files to clean, printable PDFs instantly in the browser.",
    author: "bob",
    tags: ["productivity", "open-source"],
    likes: 98,
  },
  {
    id: 3,
    title: "Regex Playground",
    description: "Test and debug regular expressions live with match highlighting and explanations.",
    author: "carol",
    tags: ["dev", "tools"],
    likes: 213,
  },
  {
    id: 4,
    title: "Budget Tracker",
    description: "A minimal personal finance tracker that runs entirely in your browser with no sign-up required.",
    author: "dave",
    tags: ["finance", "privacy"],
    likes: 77,
  },
  {
    id: 5,
    title: "Pomodoro Timer",
    description: "A clean, distraction-free Pomodoro timer to help you stay focused.",
    author: "eve",
    tags: ["productivity"],
    likes: 185,
  },
  {
    id: 6,
    title: "SVG Icon Editor",
    description: "Edit and customize SVG icons directly in the browser without any software.",
    author: "frank",
    tags: ["design", "dev"],
    likes: 64,
  },
];

export default function Home() {
  return (
    <>
      <nav>
        <span className="logo">microworks</span>
        <div className="nav-links">
          <Link href="/">Browse</Link>
          <Link href="/publish" className="btn btn-primary">
            + Publish
          </Link>
        </div>
      </nav>

      <main>
        <header className="page-header">
          <h1>Discover micro projects</h1>
          <p className="subtitle">
            Small tools, experiments, and side projects built by the community.
          </p>
        </header>

        <div className="filters">
          <button className="filter-btn active">All</button>
          <button className="filter-btn">Design</button>
          <button className="filter-btn">Dev</button>
          <button className="filter-btn">Productivity</button>
          <button className="filter-btn">Open-source</button>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="card-body">
                <h2 className="card-title">{project.title}</h2>
                <p className="card-description">{project.description}</p>
                <div className="card-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="card-footer">
                <span className="author">by {project.author}</span>
                <span className="likes">♥ {project.likes}</span>
              </div>
            </article>
          ))}
        </div>
      </main>

      <style>{`
        .page-header {
          margin-bottom: 2rem;
        }
        .page-header h1 {
          font-size: 2rem;
          font-weight: 700;
          letter-spacing: -0.03em;
          margin-bottom: 0.5rem;
        }
        .subtitle {
          color: var(--text-muted);
          font-size: 1rem;
        }
        .filters {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }
        .filter-btn {
          padding: 0.35rem 0.85rem;
          border-radius: 20px;
          border: 1px solid var(--border);
          background: transparent;
          color: var(--text-muted);
          font-size: 0.85rem;
          cursor: pointer;
          transition: all 0.15s;
        }
        .filter-btn:hover,
        .filter-btn.active {
          background: var(--accent);
          border-color: var(--accent);
          color: #fff;
        }
        .project-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.25rem;
        }
        .project-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 10px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: border-color 0.15s;
        }
        .project-card:hover {
          border-color: var(--accent);
        }
        .card-body {
          padding: 1.25rem;
          flex: 1;
        }
        .card-title {
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
        }
        .card-description {
          font-size: 0.875rem;
          color: var(--text-muted);
          line-height: 1.5;
          margin-bottom: 0.75rem;
        }
        .card-tags {
          display: flex;
          gap: 0.4rem;
          flex-wrap: wrap;
        }
        .tag {
          font-size: 0.75rem;
          padding: 0.15rem 0.5rem;
          border-radius: 4px;
          background: var(--border);
          color: var(--text-muted);
        }
        .card-footer {
          padding: 0.75rem 1.25rem;
          border-top: 1px solid var(--border);
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.8rem;
          color: var(--text-muted);
        }
        .likes {
          color: #f87171;
        }
      `}</style>
    </>
  );
}
