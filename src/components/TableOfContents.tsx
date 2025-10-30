import { useState, useEffect } from "react";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "research", label: "UX Research" },
  { id: "competitive", label: "Competitive Analysis" },
  { id: "personas", label: "Personas" },
  { id: "ux-design", label: "UX Design" },
  { id: "user-flows", label: "User Flows" },
  { id: "wireframes", label: "Wireframes" },
  { id: "ui", label: "UI Design" },
  { id: "components", label: "UI Components" },
  { id: "screens", label: "Key Screens" },
  { id: "testing", label: "Usability Testing" },
  { id: "prototype", label: "Prototype" },
];

const TableOfContents = () => {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: "-100px 0px -50% 0px" }
    );

    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="hidden lg:block fixed left-8 top-1/2 -translate-y-1/2 z-50">
      <div className="space-y-2">
        {sections.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => scrollToSection(id)}
            className={`block text-left text-sm transition-all hover:text-primary ${
              activeSection === id
                ? "text-primary font-medium"
                : "text-muted-foreground"
            }`}
          >
            <div className="flex items-center gap-2">
              <div
                className={`w-8 h-px transition-all ${
                  activeSection === id ? "bg-primary" : "bg-border"
                }`}
              />
              {label}
            </div>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default TableOfContents;
