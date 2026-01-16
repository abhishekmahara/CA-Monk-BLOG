import { useQuery } from "@tanstack/react-query";
import { getBlogById } from "../api/blogApi";

export default function BlogDetail({ blogId }) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["blog", blogId],
    queryFn: () => getBlogById(blogId),
    enabled: !!blogId,
  });

  if (!blogId) {
    return (
      <p className="text-gray-500">
        Select a blog from the left to view details
      </p>
    );
  }

  if (isLoading) return <p>Loading blog...</p>;
  if (error) return <p>Error loading blog</p>;

  return (
    <div className="space-y-4">
      <img
        src={data.coverImage}
        alt={data.title}
        className="w-full h-60 object-cover rounded"
      />
      <h1 className="text-2xl font-semibold">{data.title}</h1>
      <p className="text-gray-700 leading-relaxed">{data.content}</p>
    </div>
  );
}
