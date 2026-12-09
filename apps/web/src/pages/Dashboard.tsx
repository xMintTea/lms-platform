import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "#/integrations/trpc/react";
import { Clock, Users, BookOpen } from "lucide-react";
import { Progress } from "#/components/ui/progress";

export function Dashboard() {
    const trpc = useTRPC();
    const { data: courses = [], isLoading } = useQuery(trpc.courses.list.queryOptions());
     if (isLoading) return <div className="p-8 text-gray-500">Loading courses...</div>;
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold mb-2">Мои курсы</h1>
        <p className="text-gray-600">Продолжайте учиться и следите за своим прогрессом</p>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <Link
            key={course.id}
            to="/course/$courseId"
            params={{ courseId: course.id }}
            className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden group"
          >
            {/* Course Image */}
            <div className="relative h-40 overflow-hidden">
              <img
                src={course.imageUrl}
                alt={course.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className={`absolute top-3 left-3 ${course.color} text-white px-3 py-1 rounded-full text-sm`}>
                {course.code}
              </div>
            </div>

            {/* Course Info */}
            <div className="p-5">
              <h3 className="font-semibold text-lg mb-2 line-clamp-2">
                {course.name}
              </h3>
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                {course.description}
              </p>

              <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                <Users size={16} />
                <span>{course.instructor}</span>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                <Users size={16} />
                <span>{course.enrolled} студентов записано</span>
              </div>

              {/* Progress */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Прогресс</span>
                  <span className="font-medium">{course.progress}%</span>
                </div>
                <Progress value={course.progress} className="h-2" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <BookOpen className="text-blue-600" size={24} />
            </div>
            <div>
              <p className="text-2xl font-semibold">{courses.length}</p>
              <p className="text-gray-600 text-sm">Записанных курсов</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <Clock className="text-green-600" size={24} />
            </div>
            <div>
              <p className="text-2xl font-semibold">12</p>
              <p className="text-gray-600 text-sm">Часов в эту неделю</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <Users className="text-purple-600" size={24} />
            </div>
            <div>
              <p className="text-2xl font-semibold">3</p>
              <p className="text-gray-600 text-sm">Предстоящие дедлайны</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
