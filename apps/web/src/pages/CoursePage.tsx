import { useParams, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "#/integrations/trpc/react";
import type { ReactNode } from "react";
import { ChevronLeft, FileText, Video, MessageSquare, ClipboardList, CheckCircle2, Circle } from "lucide-react";
import { Progress } from "#/components/ui/progress";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";

export function CoursePage() {
    const { courseId } = useParams({ from: "/course/$courseId/" });
  const trpc = useTRPC();
  const { data, isLoading } = useQuery(trpc.courses.byId.queryOptions({ id: courseId }));

  if (isLoading) return <div className="p-8 text-gray-500">Loading course...</div>;

  const course = data?.course;
  const modules = data?.modules ?? [];

  if (!course) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <h2 className="text-2xl font-semibold mb-2">Course not found</h2>
        <Link to="/" className="text-blue-600 hover:underline">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video size={18} className="text-purple-600" />;
      case 'assignment': return <ClipboardList size={18} className="text-blue-600" />;
      case 'quiz': return <ClipboardList size={18} className="text-green-600" />;
      case 'resource': return <FileText size={18} className="text-gray-600" />;
      case 'forum': return <MessageSquare size={18} className="text-orange-600" />;
      default: return <FileText size={18} />;
    }
  };

  const getActivityTypeBadge = (type: string): "default" | "secondary" | "destructive" | "outline" => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      'video': 'secondary',
      'assignment': 'default',
      'quiz': 'outline',
      'resource': 'secondary',
      'forum': 'outline'
    };
    return variants[type] || 'default';
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Back Button */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <ChevronLeft size={20} />
        Обратно к дэшборду
      </Link>

      {/* Course Header */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-6">
        <div className="relative h-48">
          <img
            src={course.imageUrl}
            alt={course.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <div className={`inline-block ${course.color} px-3 py-1 rounded-full text-sm mb-2`}>
              {course.code}
            </div>
            <h1 className="text-3xl font-semibold mb-1">{course.name}</h1>
            <p className="text-gray-200">{course.instructor}</p>
          </div>
        </div>

        <div className="p-6">
          <p className="text-gray-700 mb-4">{course.description}</p>
          <div className="space-y-2 mb-5">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Прогресс выполнения</span>
              <span className="font-medium">{course.progress}%</span>
            </div>
            <Progress value={course.progress} className="h-2" />
          </div>
          <Link to="/course/$courseId/chat" params={{ courseId }}>
            <Button variant="outline" className="gap-2">
              <MessageSquare size={16} />
              Чат курса
            </Button>
          </Link>
        </div>
      </div>

      {/* Course Modules */}
      <div className="space-y-4">
        {modules.map((module) => (
          <div key={module.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
              <h2 className="font-semibold text-lg">{module.title}</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {module.activities.map((activity) => {
                const activityContent = (
                  <>
                    <div className="mt-1">
                      {activity.completed ? (
                        <CheckCircle2 size={20} className="text-green-600" />
                      ) : (
                        <Circle size={20} className="text-gray-400" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        {getActivityIcon(activity.type)}
                        <span className="font-medium hover:text-blue-600">
                          {activity.title}
                        </span>
                        <Badge variant={getActivityTypeBadge(activity.type)}>
                          {activity.type}
                        </Badge>
                      </div>
                      {activity.dueDate && (
                        <p className="text-sm text-gray-500">
                          До: {new Date(activity.dueDate).toLocaleDateString('ru-RU', {
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </p>
                      )}
                      {activity.grade !== undefined && (
                        <p className="text-sm text-green-600 mt-1">
                          Оценка: {activity.grade}%
                        </p>
                      )}
                    </div>
                  </>
                );

                let linkElement: ReactNode;
                if (activity.type === 'assignment') {
                  linkElement = (
                    <Link
                      to="/course/$courseId/assignment/$assignmentId"
                      params={{ courseId, assignmentId: activity.id }}
                      className="flex items-start gap-4"
                    >
                      {activityContent}
                    </Link>
                  );
                } else if (activity.type === 'video') {
                  linkElement = (
                    <Link
                      to="/course/$courseId/video/$videoId"
                      params={{ courseId, videoId: activity.id }}
                      className="flex items-start gap-4"
                    >
                      {activityContent}
                    </Link>
                  );
                } else if (activity.type === 'resource') {
                  linkElement = (
                    <Link
                      to="/course/$courseId/resource/$resourceId"
                      params={{ courseId, resourceId: activity.id }}
                      className="flex items-start gap-4"
                    >
                      {activityContent}
                    </Link>
                  );
                } else if (activity.type === 'quiz') {
                  linkElement = (
                    <Link
                      to="/course/$courseId/quiz/$quizId"
                      params={{ courseId, quizId: activity.id }}
                      className="flex items-start gap-4"
                    >
                      {activityContent}
                    </Link>
                  );
                } else {
                  linkElement = (
                    <div className="flex items-start gap-4">
                      {activityContent}
                    </div>
                  );
                }

                return (
                  <div
                    key={activity.id}
                    className="px-6 py-4 hover:bg-gray-50 transition-colors"
                  >
                    {linkElement}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}