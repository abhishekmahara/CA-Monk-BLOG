import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBlog } from "../api/blogApi";
import { useNavigate } from "react-router-dom";
export default function CreateBlog() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const mutation = useMutation({
    mutationFn: createBlog,
    onSuccess: () => {
      queryClient.invalidateQueries(["blogs"]);
      navigate("/");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const f = e.target;

    mutation.mutate({
      title: f.title.value.trim(),
      description: f.description.value.trim(),
      content: f.content.value.trim(),
      category: ["GENERAL"],
      date: new Date().toISOString(),
      coverImage:
        f.coverImage.value.trim() ||
        "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg",
    });


    f.reset();
  };

  return (
    <div className="max-w-xl mx-auto bg-white border rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">Create New Blog</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="coverImage"
          placeholder="Cover image URL (optional)"
          className="w-full border rounded px-3 py-2"
        />

        <input
          name="title"
          placeholder="Blog title"
          className="w-full border rounded px-3 py-2"
        />

        <textarea
          name="description"
          placeholder="Short description"
          className="w-full border rounded px-3 py-2"
        />

        <textarea
          name="content"
          placeholder="Blog content"
          rows="6"
          className="w-full border rounded px-3 py-2"
        />

        <button className="bg-black text-white px-4 py-2 rounded">
          Publish Blog
        </button>
      </form>
    </div>
  );
}
