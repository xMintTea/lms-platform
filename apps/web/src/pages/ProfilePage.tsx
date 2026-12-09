import { Mail, GraduationCap, Award, BookOpen, FileText, Code, Image, Archive, File, Download, Search, X } from "lucide-react";
import { Progress } from "#/components/ui/progress";
import { useState, type FC } from "react";
import { useTRPC } from "#/integrations/trpc/react";
import { useQuery } from "@tanstack/react-query";

const fileTypeConfig: Record<string, { icon: FC<{ size?: number; className?: string }>; color: string; bg: string }> = {
  pdf:      { icon: FileText, color: "text-red-600",   bg: "bg-red-50" },
  code:     { icon: Code,     color: "text-blue-600",  bg: "bg-blue-50" },
  document: { icon: File,     color: "text-indigo-600",bg: "bg-indigo-50" },
  image:    { icon: Image,    color: "text-green-600", bg: "bg-green-50" },
  archive:  { icon: Archive,  color: "text-orange-600",bg: "bg-orange-50" },
};

export function ProfilePage() {
    const trpc = useTRPC();
const { data, isLoading } = useQuery(trpc.profile.get.queryOptions());


  const completedActivities = 24;
  const totalActivities = 48;
  const [fileSearch, setFileSearch] = useState("");
  const [fileFilter, setFileFilter] = useState<string>("all");
  const activityProgress = (completedActivities / totalActivities) * 100;

if (isLoading || !data) return <div className="p-8 text-gray-500">Loading profile...</div>;
const { userProfile, courses, grades, userFiles } = data;
  const totalCourses = courses.length;
  
  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold mb-2">Профиль</h1>
        <p className="text-gray-600">Управляйте данными своего аккаунта и просматривайте свою успеваемость</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Info */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="text-center mb-6">
              <img
                src={userProfile.avatarUrl}
                alt={userProfile.name}
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h2 className="text-2xl font-semibold mb-1">{userProfile.name}</h2>
              <p className="text-gray-600">{userProfile.major}</p>
              <p className="text-sm text-gray-500">{userProfile.year}</p>
            </div>

            <div className="space-y-4 pt-4 border-t border-gray-200">
              <div className="flex items-center gap-3 text-gray-700">
                <Mail size={18} className="text-gray-400" />
                <span className="text-sm">{userProfile.email}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <GraduationCap size={18} className="text-gray-400" />
                <span className="text-sm">ID студента: {userProfile.studentId}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <Award size={18} className="text-gray-400" />
                <span className="text-sm">Средний балл: {userProfile.gpa}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Academic Stats */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h3 className="font-semibold text-lg mb-4">Академический обзор</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <BookOpen className="text-blue-600" size={24} />
                  <span className="text-sm text-gray-600">Зачисленные курсы</span>
                </div>
                <p className="text-3xl font-semibold text-blue-700">{totalCourses}</p>
              </div>

              <div className="bg-green-50 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Award className="text-green-600" size={24} />
                  <span className="text-sm text-gray-600">Текущий средний балл</span>
                </div>
                <p className="text-3xl font-semibold text-green-700">{userProfile.gpa}</p>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Общее завершение активности</span>
                <span className="font-medium">{completedActivities}/{totalActivities}</span>
              </div>
              <Progress value={activityProgress} className="h-3" />
              <p className="text-sm text-gray-500 mt-1">{activityProgress.toFixed(0)}% завершено</p>
            </div>
          </div>

          {/* Course Progress */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="font-semibold text-lg mb-4">Course Progress</h3>
            <div className="space-y-4">
              {courses.map((course) => (
                <div key={course.id}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium">{course.code} - {course.name}</span>
                    <span className="text-gray-600">{course.progress}%</span>
                  </div>
                  <Progress value={course.progress} className="h-2" />
                </div>
              ))}
            </div>
          </div>

          {/* Recent Grades */}
          <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
            <h3 className="font-semibold text-lg mb-4">Последние оценки</h3>
            <div className="space-y-3">
              {grades.map((courseGrade) => (
                <div key={courseGrade.courseId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">{courseGrade.courseName}</p>
                    <p className="text-sm text-gray-500">
                      {courseGrade.assignments.length} задания оценены
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-semibold text-blue-600">
                      {courseGrade.finalGrade.toFixed(1)}%
                    </p>
                    <p className="text-xs text-gray-500">
                      {courseGrade.finalGrade >= 90 ? '5' : courseGrade.finalGrade >= 80 ? '4' : courseGrade.finalGrade >= 70 ? '3' : '2'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* My Files */}
      <div className="mt-6 bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <h3 className="font-semibold text-lg">Мои файлы</h3>
          <div className="flex items-center gap-2 flex-wrap">
            {/* Search */}
            <div className="relative">
              <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={fileSearch}
                onChange={e => setFileSearch(e.target.value)}
                placeholder="Поиск файлы…"
                className="pl-8 pr-7 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-blue-400 w-40"
              />
              {fileSearch && (
                <button onClick={() => setFileSearch("")} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400">
                  <X size={12} />
                </button>
              )}
            </div>
            {/* Type filter */}
            {["all", "pdf", "code", "document", "image"].map(type => (
              <button
                key={type}
                onClick={() => setFileFilter(type)}
                className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors capitalize ${
                  fileFilter === type ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {type === "all" ? "All" : type}
              </button>
            ))}
          </div>
        </div>

        {(() => {
          const filtered = userFiles.filter(f => {
            if (fileFilter !== "all" && f.type !== fileFilter) return false;
            if (fileSearch && !f.name.toLowerCase().includes(fileSearch.toLowerCase())) return false;
            return true;
          });

          if (filtered.length === 0) return (
            <div className="text-center py-10 text-gray-400">
              <FileText size={36} className="mx-auto mb-2 opacity-30" />
              <p className="text-sm">No files found</p>
            </div>
          );

          return (
            <div className="divide-y divide-gray-100">
              {filtered.map(file => {
                const cfg = fileTypeConfig[file.type] || fileTypeConfig.document;
                const Icon = cfg.icon;
                const course = courses.find(c => c.id === file.courseId);
                return (
                  <div key={file.id} className="flex items-center gap-3 py-3 hover:bg-gray-50 -mx-2 px-2 rounded-lg transition-colors">
                    <div className={`${cfg.bg} p-2 rounded-lg shrink-0`}>
                      <Icon size={18} className={cfg.color} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{file.name}</p>
                      <div className="flex items-center gap-2 text-xs text-gray-400 mt-0.5">
                        <span>{file.size}</span>
                        <span>·</span>
                        <span>{new Date(file.uploadedAt).toLocaleDateString("ru-RU", { month: "short", day: "numeric", year: "numeric" })}</span>
                        {course && (
                          <>
                            <span>·</span>
                            <span className={`${course.color} text-white px-1.5 py-0.5 rounded-full`}>{course.code}</span>
                          </>
                        )}
                      </div>
                    </div>
                    <button className="shrink-0 p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      <Download size={16} />
                    </button>
                  </div>
                );
              })}
            </div>
          );
        })()}

        <div className="mt-4 pt-4 border-t border-gray-100 text-sm text-gray-500">
          {userFiles.length} файлов · {(userFiles.reduce((s, f) => {
            const num = parseFloat(f.size);
            const unit = f.size.includes("MB") ? 1024 : 1;
            return s + num * unit;
          }, 0) / 1024).toFixed(1)} MB использовано
        </div>
      </div>
    </div>
  );
}
