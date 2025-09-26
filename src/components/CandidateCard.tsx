import React from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Eye, Star, StarHalf, Download, Check, X } from "lucide-react";

interface Skill {
  name: string;
  matched: boolean;
}

interface Education {
  university: string;
  degree: string;
  graduationYear: number;
}

interface Experience {
  company: string;
  title: string;
  startDate: string;
  endDate: string | null;
  current: boolean;
}

interface CandidateCardProps {
  id?: string;
  name?: string;
  email?: string;
  phone?: string;
  skills?: Skill[];
  education?: Education[];
  experience?: Experience[];
  yearsOfExperience?: number;
  suitabilityScore?: number;
  matchHighlights?: string[];
  missingRequirements?: string[];
  selected?: boolean;
  onSelect?: (id: string) => void;
  onViewDetails?: (id: string) => void;
}

const CandidateCard: React.FC<CandidateCardProps> = ({
  id = "1",
  name = "John Doe",
  email = "john.doe@example.com",
  phone = "+1 (555) 123-4567",
  skills = [
    { name: "React", matched: true },
    { name: "TypeScript", matched: true },
    { name: "Node.js", matched: false },
  ],
  education = [
    {
      university: "Stanford University",
      degree: "Computer Science",
      graduationYear: 2020,
    },
  ],
  experience = [
    {
      company: "Tech Corp",
      title: "Senior Developer",
      startDate: "2021-01-01",
      endDate: null,
      current: true,
    },
  ],
  yearsOfExperience = 3,
  suitabilityScore = 85,
  matchHighlights = [
    "Strong React and TypeScript experience",
    "Previous experience in similar role",
  ],
  missingRequirements = ["AWS certification required"],
  selected = false,
  onSelect = () => {},
  onViewDetails = () => {},
}) => {
  // Get initials for avatar fallback
  const getInitials = (name: string) => {
    if (!name || typeof name !== 'string') {
      return 'JD';
    }
    return name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };

  // Get matched skills
  const matchedSkills = skills.filter((skill) => skill.matched);

  // Get the most recent experience
  const latestExperience = experience.length > 0 ? experience[0] : null;

  // Get the highest education
  const highestEducation = education.length > 0 ? education[0] : null;

  return (
    <Card
      className={`w-full bg-white border ${selected ? "border-primary border-2" : "border-gray-200"}`}
    >
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback className="bg-primary/10 text-primary">
                {getInitials(name)}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold text-lg">{name}</h3>
              {latestExperience && (
                <p className="text-sm text-muted-foreground">
                  {latestExperience.title} at {latestExperience.company}
                </p>
              )}
            </div>
          </div>
          <div className="flex flex-col items-end">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-lg">
                      {suitabilityScore}
                    </span>
                    <span className="text-xs text-muted-foreground">/100</span>
                    {suitabilityScore >= 80 ? (
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ) : suitabilityScore >= 60 ? (
                      <StarHalf className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ) : null}
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Suitability Score</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <Progress className="w-16 h-2 mt-1" value={suitabilityScore} />
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="space-y-3">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Skills</p>
            <div className="flex flex-wrap gap-1">
              {skills.slice(0, 5).map((skill, index) => (
                <Badge
                  key={index}
                  variant={skill.matched ? "default" : "outline"}
                  className={
                    skill.matched
                      ? "bg-green-100 text-green-800 hover:bg-green-200"
                      : ""
                  }
                >
                  {skill.name}
                </Badge>
              ))}
              {skills.length > 5 && (
                <Badge variant="outline">+{skills.length - 5} more</Badge>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <p className="text-xs text-muted-foreground">Experience</p>
              <p>{yearsOfExperience} years</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Education</p>
              <p>{highestEducation ? highestEducation.university : "N/A"}</p>
            </div>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-1">
              Match Highlights
            </p>
            <ul className="text-xs space-y-1">
              {matchHighlights.slice(0, 2).map((highlight, index) => (
                <li key={index} className="flex items-start gap-1">
                  <Check className="h-3 w-3 text-green-600 mt-0.5 shrink-0" />
                  <span className="line-clamp-1">{highlight}</span>
                </li>
              ))}
              {missingRequirements.slice(0, 1).map((requirement, index) => (
                <li key={index} className="flex items-start gap-1">
                  <X className="h-3 w-3 text-red-600 mt-0.5 shrink-0" />
                  <span className="line-clamp-1">{requirement}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-0">
        <div className="flex justify-between w-full">
          <Button
            variant="outline"
            size="sm"
            className="text-xs"
            onClick={() => onViewDetails(id)}
          >
            <Eye className="h-3 w-3 mr-1" />
            View Details
          </Button>
          <Button
            variant={selected ? "default" : "outline"}
            size="sm"
            className="text-xs"
            onClick={() => onSelect(id)}
          >
            {selected ? "Selected" : "Select"}
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default CandidateCard;