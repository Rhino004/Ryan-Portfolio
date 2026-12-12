import { GraduationCap, Calendar } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import StarRating from "@/components/StarRating";
import SQALogo from "@/assets/SQA.png";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const company = [
  { name: "Arvest Bank", description: [
    "Collaborate with QA leads and project teams to perform quality assurance testing for enterprise applications." ,
    "Perform testing using IBM i Access (AS400), BrowserStack, and automation tools to validate application functionality across different platforms.",
    "Worked with bank software and tools: BrowserStack, Collibra, Confluent Cloud, IBM AS400/CBS DB, and JIRA Agile Software."]
  },
  { name: "Cinedigm", description:[ 
    "Led QA testing efforts for Cinedigm, testing multiple streaming applications to verify functionality and performance.", 
    "Utilize mitmproxy and Wireshark to capture, inspect, and analyze network traffic and application communications."] 
  },
  { name: "KBL", description: [
    "Led manuel testing for the KBL website.",
    "Created automation for regression testing priotizing criticle test cases"
  ] },
];

const SQA = () => {
  return (
    <PageLayout>
      <section className="min-h-[calc(100vh-4rem)] px-6 py-20">
        <div className="container mx-auto max-w-4xl">
          {/* Role Card */}
          <div className="mb-8 card-gradient rounded-xl border border-border p-6 opacity-0 animate-fade-in md:p-8" style={{ animationDelay: "0.2s" }}>
            <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">
              {/* SQA Logo */}
              <div className="flex-shrink-0 rounded-lg bg-secondary p-4">
                <img
                  src={SQALogo}
                  alt="SQA Logo"
                  className="h-24 w-24 object-contain"
                />
              </div>

              {/* Work Info */}
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center gap-2 md:justify-start">
                  <GraduationCap className="h-5 w-5 text-primary" />
                  <h2 className="text-xl font-semibold">
                    SQA Sqaure
                  </h2>
                </div>
                
                <h3 className="mt-3 text-2xl font-bold text-primary">
                  QA Engineer (SQaaS)
                </h3>
                
                <div className="mt-4 space-y-2">                  
                  <div className="flex items-center justify-center gap-2 md:justify-start">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">
                      Worked on:{" "}
                      <span className="text-foreground font-medium">Feburary 2026 - Present</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Skills Section */}
          <div className="card-gradient rounded-xl border border-border p-6 opacity-0 animate-fade-in md:p-8" style={{ animationDelay: "0.4s" }}>
            <div className="flex items-center gap-2">
              
              <h2 className="text-xl font-semibold">Companies</h2>
            </div>
            
            <Accordion type="single" collapsible className="w-full">
              {company.map((partner, index) => (
                <AccordionItem key={partner.name} value={partner.name}>
                  <AccordionTrigger>
                    {partner.name}
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="list-disc pl-6 space-y-2">
                    {partner.description.map((description, index) => (
                      <li key={index} className="text-muted-foreground">
                        {description}
                      </li>
                    ))}
                  </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default SQA;
