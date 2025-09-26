import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Download, Filter, RefreshCw } from "lucide-react";
import ResumeUploader from "./ResumeUploader";
import JobDescriptionManager from "./JobDescriptionManager";
import CandidateList from "./CandidateList";

interface FilterState {
  university: string[];
  minExperience: number;
  requiredSkills: string[];
  customRules: string[];
}

export default function Home() {
  const [activeTab, setActiveTab] = useState("upload");
  const [candidates, setCandidates] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    university: [],
    minExperience: 0,
    requiredSkills: [],
    customRules: [],
  });

  const handleResumesProcessed = (parsedCandidates: any[]) => {
    setCandidates(parsedCandidates);
    setActiveTab("candidates");
  };

  const handleJobDescriptionProcessed = () => {
    // Simulate processing and ranking candidates against job description
    setIsLoading(true);
    setTimeout(() => {
      // This would be replaced with actual API call to rank candidates
      const rankedCandidates = [...candidates].sort(() => Math.random() - 0.5);
      setCandidates(rankedCandidates);
      setIsLoading(false);
    }, 1500);
  };

  const handleExportCSV = () => {
    // Placeholder for CSV export functionality
    console.log("Exporting candidates to CSV...");
  };

  const handleFilterChange = (newFilters: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container py-4">
          <h1 className="text-2xl font-bold">
            Recruiter Resume Parsing & Matching Tool
          </h1>
          <p className="text-muted-foreground">
            Upload resumes, define job requirements, and find the best
            candidates
          </p>
        </div>
      </header>

      <main className="container flex-1 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="flex items-center justify-between mb-6">
            <TabsList>
              <TabsTrigger value="upload">Upload Resumes</TabsTrigger>
              <TabsTrigger value="job">Job Description</TabsTrigger>
              <TabsTrigger value="candidates">Candidates</TabsTrigger>
            </TabsList>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleExportCSV}>
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </Button>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
              <Button
                size="sm"
                onClick={handleJobDescriptionProcessed}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  "Rank Candidates"
                )}
              </Button>
            </div>
          </div>

          <TabsContent value="upload" className="mt-0">
            <Card>
              <CardContent className="pt-6">
                <ResumeUploader onResumesProcessed={handleResumesProcessed} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="job" className="mt-0">
            <Card>
              <CardContent className="pt-6">
                <JobDescriptionManager
                  onJobDescriptionProcessed={handleJobDescriptionProcessed}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="candidates" className="mt-0">
            <div className="grid grid-cols-12 gap-6">
              <div className="col-span-3">
                <Card>
                  <CardContent className="pt-6">
                    <h3 className="text-lg font-medium mb-4">Filters</h3>
                    <Separator className="mb-4" />

                    <div className="space-y-6">
                      <div>
                        <h4 className="text-sm font-medium mb-2">
                          Universities
                        </h4>
                        <p className="text-sm text-muted-foreground mb-2">
                          Filter candidates by their educational institutions
                        </p>
                        {/* University filter controls would go here */}
                      </div>

                      <Separator />

                      <div>
                        <h4 className="text-sm font-medium mb-2">Experience</h4>
                        <p className="text-sm text-muted-foreground mb-2">
                          Minimum years of relevant experience
                        </p>
                        {/* Experience filter controls would go here */}
                      </div>

                      <Separator />

                      <div>
                        <h4 className="text-sm font-medium mb-2">
                          Required Skills
                        </h4>
                        <p className="text-sm text-muted-foreground mb-2">
                          Skills that candidates must possess
                        </p>
                        {/* Skills filter controls would go here */}
                      </div>

                      <Separator />

                      <div>
                        <h4 className="text-sm font-medium mb-2">
                          Custom Rules
                        </h4>
                        <p className="text-sm text-muted-foreground mb-2">
                          Define additional filtering criteria
                        </p>
                        {/* Custom rules controls would go here */}
                      </div>

                      <Button className="w-full">Apply Filters</Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="col-span-9">
                <CandidateList candidates={candidates} />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      <footer className="border-t bg-card">
        <div className="container py-4 text-center text-sm text-muted-foreground">
          Recruiter Resume Parsing & Matching Tool © {new Date().getFullYear()}
        </div>
      </footer>
    </div>
  );
}
