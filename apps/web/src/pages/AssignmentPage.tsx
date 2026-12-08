import { useParams, Link } from "@tanstack/react-router";
import type { ChangeEvent } from "react";
import { ChevronLeft, Calendar, CheckCircle2, Upload, FileText } from "lucide-react";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "#/components/ui/badge";
import { useState } from "react";
import { useTRPC } from "#/integrations/trpc/react";
import { useQuery } from "@tanstack/react-query";

export function AssignmentPage() {
  const { courseId, assignmentId } = useParams({ from: "/course/$courseId/assignment/$assignmentId" });
const trpc = useTRPC();
const { data, isLoading } = useQuery(trpc.assignments.byId.queryOptions({ courseId, assignmentId }));

const assignment = data?.assignment;
const course = data?.course;
  const [submissionText, setSubmissionText] = useState("");
  const [file, setFile] = useState<File | null>(null);

if (isLoading) return <div className="p-8 text-gray-500">Loading assignment...</div>;

  if (!assignment || !course) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <h2 className="text-2xl font-semibold mb-2">Assignment not found</h2>
        <Link to="/" className="text-blue-600 hover:underline">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  const isOverdue = new Date(assignment.dueDate) < new Date();
  const daysUntilDue = Math.ceil((new Date(assignment.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = () => {
    alert("Assignment submitted successfully!");
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back Button */}
      <Link
        to="/course/$courseId"
        params={{ courseId }}
        className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <ChevronLeft size={20} />
        Back to {course.code}
      </Link>

      {/* Assignment Header */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h1 className="text-3xl font-semibold mb-2">{assignment.title}</h1>
            <p className="text-gray-600">{course.name}</p>
          </div>
          {assignment.submitted ? (
            <Badge className="bg-green-100 text-green-800">
              <CheckCircle2 size={16} className="mr-1" />
              Submitted
            </Badge>
          ) : (
            <Badge variant={isOverdue ? "destructive" : "outline"}>
              {isOverdue ? "Overdue" : "Not Submitted"}
            </Badge>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-gray-200">
          <div className="flex items-center gap-3">
            <Calendar className="text-gray-400" size={20} />
            <div>
              <p className="text-sm text-gray-500">Due Date</p>
              <p className="font-medium">
                {new Date(assignment.dueDate).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </p>
              {!assignment.submitted && !isOverdue && (
                <p className="text-sm text-orange-600">
                  {daysUntilDue} days remaining
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <FileText className="text-gray-400" size={20} />
            <div>
              <p className="text-sm text-gray-500">Points</p>
              <p className="font-medium">{assignment.maxPoints} points</p>
            </div>
          </div>

          {assignment.grade !== undefined && (
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-gray-400" size={20} />
              <div>
                <p className="text-sm text-gray-500">Your Grade</p>
                <p className="font-medium text-green-600">
                  {assignment.grade}/{assignment.maxPoints} ({Math.round((assignment.grade / assignment.maxPoints) * 100)}%)
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Assignment Description */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Assignment Description</h2>
        <div className="prose max-w-none">
          <p className="text-gray-700 whitespace-pre-line">{assignment.description}</p>
        </div>
      </div>

      {/* Submission Section */}
      {assignment.submitted ? (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-4">Your Submission</h2>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
            <div className="flex items-center gap-2 text-green-800 mb-2">
              <CheckCircle2 size={20} />
              <span className="font-medium">Submitted successfully</span>
            </div>
            <p className="text-sm text-green-700">
              Your assignment has been submitted and is being reviewed.
            </p>
          </div>

          {assignment.grade !== undefined && (
            <div className="space-y-4">
              <div>
                <h3 className="font-medium mb-2">Grade</h3>
                <p className="text-2xl font-semibold text-green-600">
                  {assignment.grade}/{assignment.maxPoints}
                </p>
              </div>

              {assignment.feedback && (
                <div>
                  <h3 className="font-medium mb-2">Feedback</h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-700">{assignment.feedback}</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-4">Submit Assignment</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Upload File
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <Upload className="mx-auto mb-3 text-gray-400" size={32} />
                <input
                  type="file"
                  onChange={handleFileChange}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="cursor-pointer text-blue-600 hover:text-blue-700"
                >
                  Click to upload
                </label>
                <p className="text-sm text-gray-500 mt-1">
                  or drag and drop
                </p>
                {file && (
                  <p className="text-sm text-gray-700 mt-3">
                    Selected: {file.name}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Submission Comments (Optional)
              </label>
              <Textarea
                value={submissionText}
                onChange={(e) => setSubmissionText(e.target.value)}
                placeholder="Add any comments about your submission..."
                className="h-32"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button onClick={handleSubmit} size="lg">
                Submit Assignment
              </Button>
              <Button variant="outline" size="lg">
                Save Draft
              </Button>
            </div>

            {isOverdue && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-red-800 text-sm">
                  <strong>Note:</strong> This assignment is overdue. Late submissions may receive a grade penalty.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
