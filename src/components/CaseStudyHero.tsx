import { Badge } from "@/components/ui/badge";

interface CaseStudyHeroProps {
  projectName?: string;
  projectType?: string;
  timeline?: string;
  role?: string;
}

const CaseStudyHero = ({ 
  projectName = "Project Name",
  projectType = "Mobile App • Web Design",
  timeline = "6 months",
  role = "Lead UX/UI Designer"
}: CaseStudyHeroProps) => {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center bg-secondary/30">
      <div className="section-container w-full">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="flex flex-wrap gap-2 justify-center mb-4">
            <Badge variant="secondary" className="text-sm">{projectType}</Badge>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            {projectName}
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            A comprehensive case study exploring user research, design process, and final outcomes
          </p>
          
          <div className="flex flex-wrap gap-8 justify-center pt-6 text-sm">
            <div>
              <div className="text-muted-foreground mb-1">Role</div>
              <div className="font-medium">{role}</div>
            </div>
            <div>
              <div className="text-muted-foreground mb-1">Timeline</div>
              <div className="font-medium">{timeline}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudyHero;
