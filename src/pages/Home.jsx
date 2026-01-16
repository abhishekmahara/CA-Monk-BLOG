import { useState } from "react";
import BlogList from "../components/BlogList";
import BlogDetail from "../components/BlogDetail";

export default function Home() {
  const [selectedBlogId, setSelectedBlogId] = useState(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Left panel */}
      <div className="md:col-span-1">
        <h2 className="text-lg font-semibold mb-4">All Blogs</h2>
        <BlogList onSelectBlog={setSelectedBlogId} />
      </div>

      {/* Right panel */}
      <div className="md:col-span-2 bg-white border rounded-lg p-6">
        <BlogDetail blogId={selectedBlogId} />
      </div>
    </div>
  );
}
