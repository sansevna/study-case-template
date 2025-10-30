import { ReactNode } from "react";

interface CaseStudySectionProps {
  id?: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

const CaseStudySection = ({ 
  id, 
  title, 
  description, 
  children, 
  className = "" 
}: CaseStudySectionProps) => {
  return (
    <section id={id} className={`section-spacing ${className}`}>
      <div className="section-container">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
            {description && (
              <p className="text-lg text-muted-foreground">{description}</p>
            )}
          </div>
          {children}
        </div>
      </div>
    </section>
  );
};

export default CaseStudySection;
