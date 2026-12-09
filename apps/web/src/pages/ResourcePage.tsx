import { useParams, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ChevronLeft, FileText, Download, Link as LinkIcon, Calendar, User, FileSpreadsheet, File } from "lucide-react";
import { Button } from "../components/ui/button";
import { useTRPC } from "#/integrations/trpc/react";
import { useQuery } from "@tanstack/react-query";

const typeConfig: Record<string, { icon: ReactNode; label: string; color: string }> = {
  pdf: {
    icon: <FileText size={24} />,
    label: "PDF Document",
    color: "text-red-600 bg-red-50"
  },
  document: {
    icon: <File size={24} />,
    label: "Document",
    color: "text-blue-600 bg-blue-50"
  },
  spreadsheet: {
    icon: <FileSpreadsheet size={24} />,
    label: "Spreadsheet",
    color: "text-green-600 bg-green-50"
  },
  link: {
    icon: <LinkIcon size={24} />,
    label: "External Link",
    color: "text-purple-600 bg-purple-50"
  }
};

export function ResourcePage() {
  const { courseId, resourceId } = useParams({ from: "/course/$courseId/resource/$resourceId" });
  const trpc = useTRPC();
const { data, isLoading } = useQuery(trpc.resources.byId.queryOptions({ courseId, resourceId }));
if (isLoading) return <div className="p-8 text-gray-500">Loading resource...</div>;
const resource = data?.resource;
const course = data?.course;
const courseResources = data?.courseResources ?? [];

  if (!resource || !course) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <h2 className="text-2xl font-semibold mb-2">Resource not found</h2>
        <Link to="/course/$courseId" params={{ courseId }} className="text-blue-600 hover:underline">
          Return to Course
        </Link>
      </div>
    );
  }

  const config = typeConfig[resource.type] || typeConfig.document;

  return (
    <div className="max-w-5xl mx-auto">
      {/* Back Button */}
      <Link
        to="/course/$courseId"
        params={{ courseId }}
        className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <ChevronLeft size={20} />
        Back to {course.code}
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Resource Header */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <div className="flex items-start gap-4 mb-4">
              <div className={`p-3 rounded-lg ${config.color}`}>
                {config.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm text-gray-500">{config.label}</span>
                </div>
                <h1 className="text-2xl font-semibold">{resource.title}</h1>
              </div>
            </div>

            <p className="text-gray-600 mb-6">{resource.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-t border-gray-200">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <User size={16} className="text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">Author</p>
                  <p>{resource.author}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar size={16} className="text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">Uploaded</p>
                  <p>{new Date(resource.uploadedAt).toLocaleDateString('ru-RU', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}</p>
                </div>
              </div>
              {resource.fileSize && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FileText size={16} className="text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-400">File Size</p>
                    <p>{resource.fileSize}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-3 mt-4">
              <Button className="gap-2">
                <Download size={16} />
                Download
              </Button>
              {resource.type === 'link' && (
                <Button variant="outline" className="gap-2">
                  <LinkIcon size={16} />
                  Open Link
                </Button>
              )}
            </div>
          </div>

          {/* Resource Content Preview */}
          {resource.content && (
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold mb-4">Preview</h2>
              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200 max-h-[600px] overflow-y-auto">
                <pre className="text-sm text-gray-700 whitespace-pre-wrap font-sans leading-relaxed">
                  {resource.content}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar: Course Resources */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm overflow-hidden sticky top-24">
            <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
              <h2 className="font-semibold">Course Resources</h2>
              <p className="text-sm text-gray-500">{courseResources.length} files</p>
            </div>
            <div className="divide-y divide-gray-100">
              {courseResources.map((r) => {
                const rConfig = typeConfig[r.type] || typeConfig.document;
                return (
                  <Link
                    key={r.id}
                    to="/course/$courseId/resource/$resourceId"
                    params={{ courseId, resourceId: r.id }}
                    className={`flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors ${r.id === resourceId ? 'bg-blue-50 border-l-4 border-blue-600' : ''}`}
                  >
                    <div className={`p-2 rounded ${rConfig.color} shrink-0`}>
                      {rConfig.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium line-clamp-2 ${r.id === resourceId ? 'text-blue-700' : 'text-gray-800'}`}>
                        {r.title}
                      </p>
                      {r.fileSize && (
                        <p className="text-xs text-gray-500 mt-0.5">{r.fileSize}</p>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
