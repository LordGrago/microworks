"use client";

import Link from "next/link";
import { useState } from "react";

const TAGS = ["design", "dev", "productivity", "finance", "open-source", "tools", "privacy", "fun"];

export default function PublishPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [url, setUrl] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function toggleTag(tag: string) {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }

  function validate() {
    const e: Record<string, string> = {};
    if (!title.trim()) e.title = "Title is required.";
    if (!description.trim()) e.description = "Description is required.";
    if (!url.trim()) {
      e.url = "URL is required.";
    } else {
      try {
        new URL(url);
      } catch {
        e.url = "Please enter a valid URL.";
      }
    }
    if (selectedTags.length === 0) e.tags = "Select at least one tag.";
    return e;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <>
        <nav>
          <Link href="/" className="logo">microworks</Link>
          <div className="nav-links">
            <Link href="/">Browse</Link>
            <Link href="/publish" className="btn btn-primary">+ Publish</Link>
          </div>
        </nav>
        <main>
          <div className="success-state">
            <div className="success-icon">✓</div>
            <h1>Project submitted!</h1>
            <p>Thanks for sharing <strong>{title}</strong> with the community.</p>
            <div className="success-actions">
              <Link href="/" className="btn btn-primary">Back to Browse</Link>
              <button
                className="btn btn-secondary"
                onClick={() => {
                  setTitle("");
                  setDescription("");
                  setUrl("");
                  setSelectedTags([]);
                  setSubmitted(false);
                }}
              >
                Submit another
              </button>
            </div>
          </div>
        </main>
        <style>{`
          .success-state {
            text-align: center;
            padding: 4rem 2rem;
          }
          .success-icon {
            width: 60px;
            height: 60px;
            border-radius: 50%;
            background: var(--success);
            color: #fff;
            font-size: 1.75rem;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 1.5rem;
          }
          .success-state h1 {
            font-size: 1.75rem;
            font-weight: 700;
            margin-bottom: 0.5rem;
          }
          .success-state p {
            color: var(--text-muted);
            margin-bottom: 2rem;
          }
          .success-actions {
            display: flex;
            gap: 1rem;
            justify-content: center;
          }
        `}</style>
      </>
    );
  }

  return (
    <>
      <nav>
        <Link href="/" className="logo">microworks</Link>
        <div className="nav-links">
          <Link href="/">Browse</Link>
          <Link href="/publish" className="btn btn-primary">+ Publish</Link>
        </div>
      </nav>

      <main>
        <div className="publish-layout">
          <div className="publish-header">
            <h1>Publish a project</h1>
            <p className="subtitle">Share your micro project with the community.</p>
          </div>

          <form className="publish-form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="title">Project title</label>
              <input
                id="title"
                type="text"
                placeholder="e.g. Color Palette Generator"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={errors.title ? "error" : ""}
              />
              {errors.title && <span className="field-error">{errors.title}</span>}
            </div>

            <div className="field">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                placeholder="What does it do? Who is it for? Keep it short and clear."
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className={errors.description ? "error" : ""}
              />
              {errors.description && <span className="field-error">{errors.description}</span>}
            </div>

            <div className="field">
              <label htmlFor="url">Project URL</label>
              <input
                id="url"
                type="url"
                placeholder="https://your-project.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className={errors.url ? "error" : ""}
              />
              {errors.url && <span className="field-error">{errors.url}</span>}
            </div>

            <div className="field">
              <label>Tags</label>
              <div className="tag-picker">
                {TAGS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className={`tag-option ${selectedTags.includes(tag) ? "selected" : ""}`}
                    onClick={() => toggleTag(tag)}
                  >
                    {tag}
                  </button>
                ))}
              </div>
              {errors.tags && <span className="field-error">{errors.tags}</span>}
            </div>

            <div className="form-actions">
              <Link href="/" className="btn btn-secondary">Cancel</Link>
              <button type="submit" className="btn btn-primary">Publish project</button>
            </div>
          </form>
        </div>
      </main>

      <style>{`
        .publish-layout {
          max-width: 600px;
          margin: 0 auto;
        }
        .publish-header {
          margin-bottom: 2rem;
        }
        .publish-header h1 {
          font-size: 1.75rem;
          font-weight: 700;
          letter-spacing: -0.03em;
          margin-bottom: 0.4rem;
        }
        .publish-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .field {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }
        .field label {
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--text);
        }
        .field input,
        .field textarea {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 6px;
          color: var(--text);
          font-size: 0.9rem;
          padding: 0.6rem 0.85rem;
          font-family: inherit;
          transition: border-color 0.15s;
          resize: vertical;
        }
        .field input::placeholder,
        .field textarea::placeholder {
          color: var(--text-muted);
        }
        .field input:focus,
        .field textarea:focus {
          outline: none;
          border-color: var(--accent);
        }
        .field input.error,
        .field textarea.error {
          border-color: var(--danger);
        }
        .field-error {
          font-size: 0.8rem;
          color: var(--danger);
        }
        .tag-picker {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        .tag-option {
          padding: 0.3rem 0.75rem;
          border-radius: 20px;
          border: 1px solid var(--border);
          background: transparent;
          color: var(--text-muted);
          font-size: 0.85rem;
          cursor: pointer;
          transition: all 0.15s;
        }
        .tag-option:hover {
          border-color: var(--accent);
          color: var(--accent);
        }
        .tag-option.selected {
          background: var(--accent);
          border-color: var(--accent);
          color: #fff;
        }
        .form-actions {
          display: flex;
          gap: 0.75rem;
          justify-content: flex-end;
          padding-top: 0.5rem;
        }
        .logo {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--text);
          letter-spacing: -0.02em;
        }
      `}</style>
    </>
  );
}
