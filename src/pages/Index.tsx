import CaseStudyHero from "@/components/CaseStudyHero";
import CaseStudySection from "@/components/CaseStudySection";
import ContentPlaceholder from "@/components/ContentPlaceholder";
import TableOfContents from "@/components/TableOfContents";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-placeholder.jpg";
import researchImage from "@/assets/research-placeholder.jpg";
import wireframeImage from "@/assets/wireframe-placeholder.jpg";

const Index = () => {
  return (
    <div className="min-h-screen">
      <TableOfContents />
      
      <CaseStudyHero />

      {/* Project Overview */}
      <CaseStudySection
        id="overview"
        title="Project Overview"
        description="Understanding the challenge and defining the goals"
      >
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">The Challenge</h3>
            <p className="text-muted-foreground">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor 
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud 
              exercitation ullamco laboris.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">The Goals</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Improve user engagement by 40%</li>
              <li>• Reduce task completion time</li>
              <li>• Enhance overall user satisfaction</li>
              <li>• Create an intuitive interface</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8">
          <img 
            src={heroImage} 
            alt="Project overview" 
            className="w-full rounded-lg shadow-lg"
          />
        </div>
      </CaseStudySection>

      {/* UX Research */}
      <CaseStudySection
        id="research"
        title="UX Research"
        description="Discovering user needs through interviews and surveys"
        className="bg-secondary/20"
      >
        <div className="space-y-8">
          <img 
            src={researchImage} 
            alt="UX Research process" 
            className="w-full rounded-lg shadow-lg"
          />
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-primary mb-2">24</div>
                <div className="text-sm text-muted-foreground">User Interviews</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-primary mb-2">150+</div>
                <div className="text-sm text-muted-foreground">Survey Responses</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-primary mb-2">5</div>
                <div className="text-sm text-muted-foreground">Key Insights</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </CaseStudySection>

      {/* Competitive Analysis */}
      <CaseStudySection
        id="competitive"
        title="Competitive Analysis"
        description="Analyzing the market landscape and identifying opportunities"
      >
        <div className="space-y-6">
          <ContentPlaceholder type="chart" height="h-96" title="Competitive Matrix" />
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardContent className="pt-6 space-y-3">
                <h3 className="font-semibold">Strengths</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Strong brand recognition</li>
                  <li>• Intuitive user interface</li>
                  <li>• Robust feature set</li>
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 space-y-3">
                <h3 className="font-semibold">Opportunities</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Mobile-first approach</li>
                  <li>• Personalization features</li>
                  <li>• Better onboarding experience</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </CaseStudySection>

      {/* Personas */}
      <CaseStudySection
        id="personas"
        title="User Personas"
        description="Defining our target users and their needs"
        className="bg-secondary/20"
      >
        <div className="grid md:grid-cols-2 gap-8">
          {[1, 2].map((i) => (
            <Card key={i} className="overflow-hidden">
              <div className="h-32 bg-primary/10" />
              <CardContent className="pt-6 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold mb-1">Persona Name {i}</h3>
                  <p className="text-sm text-muted-foreground">Age 28 • Role Description</p>
                </div>
                <div className="space-y-2">
                  <div>
                    <div className="text-sm font-medium mb-1">Goals</div>
                    <p className="text-sm text-muted-foreground">
                      Achieve specific objectives efficiently and effectively
                    </p>
                  </div>
                  <div>
                    <div className="text-sm font-medium mb-1">Pain Points</div>
                    <p className="text-sm text-muted-foreground">
                      Current challenges and frustrations with existing solutions
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CaseStudySection>

      {/* UX Design */}
      <CaseStudySection
        id="ux-design"
        title="UX Design Process"
        description="Translating research insights into design solutions"
      >
        <div className="space-y-8">
          <div className="grid md:grid-cols-4 gap-4">
            {["Define", "Ideate", "Design", "Iterate"].map((phase) => (
              <Card key={phase} className="text-center">
                <CardContent className="pt-6">
                  <div className="text-lg font-semibold">{phase}</div>
                </CardContent>
              </Card>
            ))}
          </div>
          <ContentPlaceholder type="image" height="h-96" title="Design Process Visualization" />
        </div>
      </CaseStudySection>

      {/* User Flows */}
      <CaseStudySection
        id="user-flows"
        title="User Flows"
        description="Mapping key user journeys and interactions"
        className="bg-secondary/20"
      >
        <ContentPlaceholder type="chart" height="h-[600px]" title="User Flow Diagram" />
      </CaseStudySection>

      {/* Wireframes */}
      <CaseStudySection
        id="wireframes"
        title="Wireframes"
        description="Low-fidelity designs to validate structure and layout"
      >
        <div className="space-y-8">
          <img 
            src={wireframeImage} 
            alt="Wireframes" 
            className="w-full rounded-lg shadow-lg"
          />
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <ContentPlaceholder key={i} type="image" height="h-64" title={`Wireframe ${i}`} />
            ))}
          </div>
        </div>
      </CaseStudySection>

      {/* UI Design */}
      <CaseStudySection
        id="ui"
        title="UI Design"
        description="Creating the visual language and design system"
        className="bg-secondary/20"
      >
        <div className="space-y-8">
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-semibold mb-4">Design System Principles</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                    <span className="text-2xl">🎨</span>
                  </div>
                  <h4 className="font-medium mb-2">Consistency</h4>
                  <p className="text-sm text-muted-foreground">
                    Unified design language across all touchpoints
                  </p>
                </div>
                <div>
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                    <span className="text-2xl">⚡</span>
                  </div>
                  <h4 className="font-medium mb-2">Efficiency</h4>
                  <p className="text-sm text-muted-foreground">
                    Streamlined workflows and quick actions
                  </p>
                </div>
                <div>
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                    <span className="text-2xl">♿</span>
                  </div>
                  <h4 className="font-medium mb-2">Accessibility</h4>
                  <p className="text-sm text-muted-foreground">
                    Inclusive design for all users
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </CaseStudySection>

      {/* UI Components */}
      <CaseStudySection
        id="components"
        title="UI Component Library"
        description="Reusable components for consistency and scalability"
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {["Buttons", "Forms", "Cards", "Navigation", "Modals", "Tables"].map((component) => (
            <Card key={component}>
              <CardContent className="pt-6">
                <ContentPlaceholder type="image" height="h-32" title={component} />
              </CardContent>
            </Card>
          ))}
        </div>
      </CaseStudySection>

      {/* High-Fidelity Screens */}
      <CaseStudySection
        id="screens"
        title="High-Fidelity Key Screens"
        description="Final designs showcasing the complete user experience"
        className="bg-secondary/20"
      >
        <div className="space-y-12">
          {[1, 2, 3].map((i) => (
            <div key={i} className="space-y-4">
              <h3 className="text-xl font-semibold">Screen {i}: Feature Name</h3>
              <ContentPlaceholder type="image" height="h-[500px]" title={`High-Fidelity Screen ${i}`} />
            </div>
          ))}
        </div>
      </CaseStudySection>

      {/* Usability Testing */}
      <CaseStudySection
        id="testing"
        title="Usability Testing"
        description="Validating designs with real users"
      >
        <div className="space-y-8">
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="pt-6 space-y-4">
                <h3 className="text-lg font-semibold">Testing Methodology</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• 12 moderated usability tests</li>
                  <li>• Task-based scenarios</li>
                  <li>• Think-aloud protocol</li>
                  <li>• Post-test questionnaires</li>
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 space-y-4">
                <h3 className="text-lg font-semibold">Key Findings</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• 95% task completion rate</li>
                  <li>• Average SUS score: 82</li>
                  <li>• 3 critical issues identified</li>
                  <li>• 8 minor improvements suggested</li>
                </ul>
              </CardContent>
            </Card>
          </div>
          <ContentPlaceholder type="chart" height="h-80" title="Testing Results" />
        </div>
      </CaseStudySection>

      {/* Prototype */}
      <CaseStudySection
        id="prototype"
        title="Interactive Prototype"
        description="Test the final design yourself"
        className="bg-secondary/20"
      >
        <div className="text-center space-y-6">
          <Card className="overflow-hidden">
            <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="text-6xl">🎨</div>
                <p className="text-muted-foreground">Interactive Prototype Embed</p>
              </div>
            </div>
          </Card>
          <Button size="lg" className="gap-2">
            View Interactive Prototype
            <span>→</span>
          </Button>
        </div>
      </CaseStudySection>

      {/* Footer */}
      <footer className="border-t py-12">
        <div className="section-container text-center text-muted-foreground">
          <p>© 2025 UX Case Study Template</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
