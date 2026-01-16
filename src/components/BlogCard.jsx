import { Card, CardContent } from "@/components/ui/card";

export default function BlogCard({ blog, onClick }) {
  return (
    <Card
      onClick={onClick}
      className="cursor-pointer hover:shadow-md transition"
    >
      <CardContent className="p-4 space-y-2">
        <div className="flex gap-2 flex-wrap">
          {blog.category.map((c) => (
            <span
              key={c}
              className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
            >
              {c}
            </span>
          ))}
        </div>

        <h3 className="text-base font-semibold">{blog.title}</h3>
        <p className="text-sm text-gray-600 line-clamp-2">
          {blog.description}
        </p>
      </CardContent>
    </Card>
  );
}
