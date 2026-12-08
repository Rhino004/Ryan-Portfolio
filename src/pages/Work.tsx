import { FolderOpen, CalendarDays, IdCard} from "lucide-react";
import { Link } from "react-router-dom";

import PageLayout from "@/components/PageLayout";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const work = [
  {
    name: "SQA Square",
    title: "QA Engineer (SQaaS)",
    date: "February 2026 - Present",
    description: "Partnered with clients including Cinedigm and Arvest Bank, executing rigorous manual testing  across streaming devices, smart screens, core banking platforms, and client applications while working under embedded senior engineering leadership.",
    page: "/SQA"
  },
  {
    name: "Burlington",
    title: "Lost and Found",
    date: "April 2021 - April 2022",
    description: " Monitored sales floor activity to proactively identify and deter theft, loss, and shrinkage, directly contributing to inventory asset protection and store profitability.",
    page: "/Burlington"
  }
];

const Work = () => {
  return (
    <PageLayout>
      <section className="min-h-[calc(100vh-4rem)] px-6 py-20">
        <div className="container mx-auto max-w-5xl">
          {/* Header */}
          <div className="mb-12 text-center opacity-0 animate-fade-in">
            <p className="font-mono text-sm text-primary">{"My Work"}</p>
            <h1 className="mt-2 text-4xl font-bold md:text-5xl">Work Experience </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Information about my history
            </p>
          </div>

          {/* works Table */}
          <div className="card-gradient rounded-xl border border-border opacity-0 animate-fade-in overflow-hidden" style={{ animationDelay: "0.2s" }}>
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-primary font-semibold">
                    <div className="flex items-center gap-2">
                      <FolderOpen className="h-4 w-4" />
                      Company
                    </div>
                  </TableHead>
                  <TableHead className="text-primary font-semibold">
                    <div className="flex items-center gap-2">
                      <IdCard className="h-4 w-4" />
                      Title
                    </div>
                  </TableHead>
                  <TableHead className="text-primary font-semibold">
                    <div className="flex items-center gap-2">
                      <CalendarDays className="h-4 w-4"/>
                      Date
                    </div>
                    </TableHead>
                  <TableHead className="text-primary font-semibold">Description</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {work.map((work, index) => (
                  <TableRow
                    key={work.name}
                    className="border-border transition-colors hover:bg-secondary/50"
                  >
                    <TableCell className="font-mono font-medium">
                      <div className="flex items-center gap-2">
                        <Link
                        to={work.page}>
                        {work.name}
                        </Link>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono font-medium">
                      <div className="flex items-center gap-2">
                        <Link
                        to={work.page}>
                        {work.title}
                        </Link>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {work.date}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {work.description}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Additional Info */}
          <div className="mt-8 text-center opacity-0 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <p className="text-muted-foreground">
              Click on the position for more detailed information
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Work;
