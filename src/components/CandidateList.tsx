import React, { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./ui/pagination";
import { Download, Grid3X3, List } from "lucide-react";
import CandidateCard from "./CandidateCard";

interface Candidate {
  id: string;
  name: string;
  email: string;
  phone?: string;
  education: {
    university: string;
    degree: string;
    graduationYear: number;
  }[];
  experience: {
    title: string;
    company: string;
    startDate: string;
    endDate?: string;
    description?: string;
  }[];
  skills: string[];
  yearsOfExperience: number;
  suitabilityScore: number;
  matchHighlights: {
    matched: string[];
    missing: string[];
  };
}

interface CandidateListProps {
  candidates?: Candidate[];
  onExport?: () => void;
  isLoading?: boolean;
}

const CandidateList: React.FC<CandidateListProps> = ({
  candidates = [],
  onExport = () => {},
  isLoading = false,
}) => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState<string>("suitabilityScore");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 9;

  // Mock data for demonstration when no candidates are provided
  const mockCandidates: Candidate[] = [
    {
      id: "1",
      name: "Jane Smith",
      email: "jane.smith@example.com",
      phone: "(555) 123-4567",
      education: [
        {
          university: "Stanford University",
          degree: "Master of Computer Science",
          graduationYear: 2019,
        },
      ],
      experience: [
        {
          title: "Senior Software Engineer",
          company: "Tech Solutions Inc.",
          startDate: "2019-06",
          endDate: "Present",
          description: "Led development of cloud-based applications",
        },
      ],
      skills: ["React", "TypeScript", "Node.js", "AWS", "GraphQL"],
      yearsOfExperience: 5,
      suitabilityScore: 92,
      matchHighlights: {
        matched: ["React", "TypeScript", "AWS"],
        missing: ["Docker"],
      },
    },
    {
      id: "2",
      name: "John Doe",
      email: "john.doe@example.com",
      education: [
        {
          university: "MIT",
          degree: "Bachelor of Computer Science",
          graduationYear: 2020,
        },
      ],
      experience: [
        {
          title: "Software Developer",
          company: "Innovative Tech",
          startDate: "2020-08",
          endDate: "Present",
        },
      ],
      skills: ["JavaScript", "React", "CSS", "HTML", "Python"],
      yearsOfExperience: 3,
      suitabilityScore: 85,
      matchHighlights: {
        matched: ["React", "JavaScript"],
        missing: ["TypeScript", "AWS"],
      },
    },
    {
      id: "3",
      name: "Emily Johnson",
      email: "emily.johnson@example.com",
      phone: "(555) 987-6543",
      education: [
        {
          university: "UC Berkeley",
          degree: "Master of Data Science",
          graduationYear: 2018,
        },
      ],
      experience: [
        {
          title: "Data Scientist",
          company: "Data Insights Corp",
          startDate: "2018-05",
          endDate: "Present",
        },
      ],
      skills: [
        "Python",
        "Machine Learning",
        "SQL",
        "TensorFlow",
        "Data Visualization",
      ],
      yearsOfExperience: 5,
      suitabilityScore: 78,
      matchHighlights: {
        matched: ["Python", "Machine Learning"],
        missing: ["React", "JavaScript", "AWS"],
      },
    },
  ];

  const displayCandidates = candidates.length > 0 ? candidates : mockCandidates;

  // Sort candidates based on selected criteria
  const sortedCandidates = [...displayCandidates].sort((a, b) => {
    if (sortBy === "suitabilityScore") {
      return b.suitabilityScore - a.suitabilityScore;
    } else if (sortBy === "yearsOfExperience") {
      return b.yearsOfExperience - a.yearsOfExperience;
    } else if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    }
    return 0;
  });

  // Pagination logic
  const totalPages = Math.ceil(sortedCandidates.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCandidates = sortedCandidates.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  return (
    <div className="bg-white rounded-lg shadow p-6 w-full">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">
          Candidates ({displayCandidates.length})
        </h2>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium">Sort by:</span>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="suitabilityScore">Match Score</SelectItem>
                <SelectItem value="yearsOfExperience">Experience</SelectItem>
                <SelectItem value="name">Name</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="icon"
              onClick={() => setViewMode("grid")}
              title="Grid View"
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="icon"
              onClick={() => setViewMode("list")}
              title="List View"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
          <Button
            onClick={onExport}
            variant="outline"
            className="flex items-center"
          >
            <Download className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      ) : displayCandidates.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-lg text-gray-500">
            No candidates found. Upload resumes to get started.
          </p>
        </Card>
      ) : (
        <>
          <div
            className={`grid ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"} gap-6`}
          >
            {paginatedCandidates.map((candidate) => (
              <CandidateCard
                key={candidate.id}
                candidate={candidate}
                viewMode={viewMode}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-8">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      onClick={() =>
                        setCurrentPage((prev) => Math.max(prev - 1, 1))
                      }
                      className={
                        currentPage === 1
                          ? "pointer-events-none opacity-50"
                          : "cursor-pointer"
                      }
                    />
                  </PaginationItem>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => (
                      <PaginationItem key={page}>
                        <PaginationLink
                          isActive={currentPage === page}
                          onClick={() => setCurrentPage(page)}
                        >
                          {page}
                        </PaginationLink>
                      </PaginationItem>
                    ),
                  )}

                  <PaginationItem>
                    <PaginationNext
                      onClick={() =>
                        setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                      }
                      className={
                        currentPage === totalPages
                          ? "pointer-events-none opacity-50"
                          : "cursor-pointer"
                      }
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default CandidateList;
