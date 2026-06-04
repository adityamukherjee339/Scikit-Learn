"use client";

import { useState, useEffect } from "react";

const navData = [
  {
    label: "Fundamentals",
    items: [
      { href: "intro", text: "Introduction & Setup" },
      { href: "api", text: "Estimator API" },
      { href: "datasets", text: "Built-in Datasets" },
      { href: "preprocessing", text: "Data Preprocessing" },
    ],
  },
  {
    label: "Supervised Learning",
    items: [
      { href: "linear-reg", text: "Linear Regression" },
      { href: "logistic-reg", text: "Logistic Regression" },
      { href: "knn", text: "K-Nearest Neighbors" },
      { href: "svm", text: "Support Vector Machine" },
      { href: "dtree", text: "Decision Tree" },
      { href: "rf", text: "Random Forest" },
      { href: "naive-bayes", text: "Naive Bayes" },
    ],
  },
  {
    label: "Unsupervised Learning",
    items: [
      { href: "kmeans", text: "K-Means Clustering" },
      { href: "dbscan", text: "DBSCAN" },
      { href: "pca", text: "PCA" },
      { href: "hierarchical", text: "Hierarchical Clustering" },
    ],
  },
  {
    label: "Model Evaluation",
    items: [
      { href: "metrics", text: "Metrics & Scoring" },
      { href: "cv", text: "Cross-Validation" },
      { href: "tuning", text: "Hyperparameter Tuning" },
      { href: "pipeline", text: "Pipelines" },
    ],
  },
];

export default function Sidebar() {
  const [activeId, setActiveId] = useState("intro");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const sections = document.querySelectorAll(".section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { threshold: 0.25 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Close sidebar on route changes or ESC
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const target = document.getElementById(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile menu button */}
      <button
        className="mobile-menu-btn"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation menu"
        id="mobile-menu-toggle"
      >
        {isOpen ? "✕" : "☰"}
      </button>

      {/* Overlay */}
      <div
        className={`sidebar-overlay${isOpen ? " show" : ""}`}
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar */}
      <nav className={`sidebar${isOpen ? " open" : ""}`} id="sidebar-nav">
        <div className="sidebar-logo">
          <h1>scikit-learn</h1>
          <p>Complete Reference Notes</p>
        </div>

        {navData.map((section) => (
          <div className="nav-section" key={section.label}>
            <div className="nav-label">{section.label}</div>
            {section.items.map((item) => (
              <a
                key={item.href}
                className={`nav-item${activeId === item.href ? " active" : ""}`}
                href={`#${item.href}`}
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {item.text}
              </a>
            ))}
          </div>
        ))}
      </nav>
    </>
  );
}
