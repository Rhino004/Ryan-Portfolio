import { GraduationCap, Calendar } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import StarRating from "@/components/StarRating";
import burlington from "@/assets/Burlington.png"

const languages = [
  { name: "Python", rating: 4 },
  { name: "C++", rating: 4 },
  { name: "C", rating: 3 },
  { name: "CSS", rating: 3 },
  { name: "HTML", rating: 2 },
  { name: "JavaScript", rating: 2 },
  
];

const Burlington = () => {
  return (
    <PageLayout>
      <section className="min-h-[calc(100vh-4rem)] px-6 py-20">
        <div className="container mx-auto max-w-4xl">
          {/* Education Card */}
          <div className="mb-8 card-gradient rounded-xl border border-border p-6 opacity-0 animate-fade-in md:p-8" style={{ animationDelay: "0.2s" }}>
            <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">
              {/* CSULB Logo */}
              <div className="flex-shrink-0 rounded-lg bg-secondary p-4">
                <img
                  src={burlington}
                  alt="Burlington Logo"
                  className="h-24 w-24 object-contain"
                />
              </div>

              {/* Education Info */}
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center gap-2 md:justify-start">
                  <GraduationCap className="h-5 w-5 text-primary" />
                  <h2 className="text-xl font-semibold">Burlington</h2>
                </div>
                
                <h3 className="mt-3 text-2xl font-bold text-primary">
                  Lost and Found
                </h3>
                
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-center gap-2 md:justify-start">
                    
                    <span className="text-muted-foreground">
                      Date: <span className="text-foreground font-medium"> April 2021 - April 2022</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Skills Section */}
          <div className="card-gradient rounded-xl border border-border p-6 opacity-0 animate-fade-in md:p-8" style={{ animationDelay: "0.4s" }}>
            <div className="flex items-center gap-2">
              
              <h2 className="text-xl font-semibold">Responsiblity</h2>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              
            </div>

            <ul className="list-disc pl-6 space-y-2"> 
              <li>
                Monitored store activity and reported suspected theft or suspicious behavior to appropriate personnel.
              </li>
              <li>
                Delivered exceptional, customer-first service in a high-volume retail environment, maintaining a welcoming and professional demeanor to enhance the overall shopping experience and build brand loyalty.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Burlington;
