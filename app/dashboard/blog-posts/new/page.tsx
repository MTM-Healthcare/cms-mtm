import BlogPostForm from "@/components/BlogPostForm";

export default function NewBlogPostPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Tambah Artikel</h1>
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <BlogPostForm />
      </div>
    </div>
  );
}
