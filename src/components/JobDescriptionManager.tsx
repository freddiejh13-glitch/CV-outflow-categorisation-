import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Upload, FileText, X, Edit, Save, Trash2 } from "lucide-react";
import { Alert, AlertDescription } from "./ui/alert";

interface JobDescriptionManagerProps {
  onJobDescriptionChange?: (jobDescription: string) => void;
}

const JobDescriptionManager = ({
  onJobDescriptionChange = () => {},
}: JobDescriptionManagerProps) => {
  const [jobDescription, setJobDescription] = useState<string>("");
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [fileName, setFileName] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setJobDescription(e.target.value);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setError("");

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        setJobDescription(text);
        setSuccess(`Successfully uploaded job description from ${file.name}`);
        onJobDescriptionChange(text);
        setTimeout(() => setSuccess(""), 3000);
      } catch (err) {
        setError("Failed to parse job description file");
      }
    };
    reader.onerror = () => {
      setError("Failed to read file");
    };
    reader.readAsText(file);
  };

  const handleSave = () => {
    setIsEditing(false);
    setSuccess("Job description saved successfully");
    onJobDescriptionChange(jobDescription);
    setTimeout(() => setSuccess(""), 3000);
  };

  const handleClear = () => {
    setJobDescription("");
    setFileName("");
    setIsEditing(false);
    onJobDescriptionChange("");
  };

  return (
    <Card className="w-full bg-white">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-xl font-bold">Job Description</CardTitle>
        <div className="flex space-x-2">
          {jobDescription && !isEditing && (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(true)}
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
              <Button variant="outline" size="sm" onClick={handleClear}>
                <Trash2 className="h-4 w-4 mr-2" />
                Clear
              </Button>
            </>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {error && (
          <Alert variant="destructive" className="mb-4">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {success && (
          <Alert className="mb-4 bg-green-50 text-green-800 border-green-200">
            <AlertDescription>{success}</AlertDescription>
          </Alert>
        )}

        {!jobDescription || isEditing ? (
          <div className="space-y-4">
            <div>
              <Label htmlFor="job-description">Enter job description</Label>
              <Textarea
                id="job-description"
                placeholder="Paste job description here..."
                className="min-h-[120px] mt-2"
                value={jobDescription}
                onChange={handleTextChange}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Label htmlFor="file-upload" className="cursor-pointer">
                  <div className="flex items-center space-x-2 px-4 py-2 border rounded-md hover:bg-gray-50">
                    <Upload className="h-4 w-4" />
                    <span>Upload File</span>
                  </div>
                </Label>
                <Input
                  id="file-upload"
                  type="file"
                  className="hidden"
                  accept=".txt,.pdf,.docx"
                  onChange={handleFileUpload}
                />
                {fileName && (
                  <span className="text-sm text-gray-500">{fileName}</span>
                )}
              </div>

              {isEditing && (
                <Button onClick={handleSave}>
                  <Save className="h-4 w-4 mr-2" />
                  Save
                </Button>
              )}
              {!isEditing && jobDescription && (
                <Button
                  onClick={() => {
                    onJobDescriptionChange(jobDescription);
                    setSuccess("Job description applied successfully");
                    setTimeout(() => setSuccess(""), 3000);
                  }}
                >
                  Apply
                </Button>
              )}
            </div>
          </div>
        ) : (
          <div className="border rounded-md p-4 bg-gray-50">
            <div className="flex items-center mb-2">
              <FileText className="h-5 w-5 mr-2 text-blue-600" />
              <h3 className="font-medium">Current Job Description</h3>
            </div>
            <div className="max-h-[150px] overflow-y-auto whitespace-pre-wrap text-sm">
              {jobDescription}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default JobDescriptionManager;
