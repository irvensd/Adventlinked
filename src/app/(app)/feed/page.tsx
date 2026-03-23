import { PostComposer } from "@/components/feed/PostComposer";
import { PostCard } from "@/components/feed/PostCard";
import { mockPosts } from "@/data/mock-posts";

export default function FeedPage() {
  return (
    <div className="w-full min-w-0">
      <div className="mb-14 md:mb-16">
        <PostComposer />
      </div>
      <div className="space-y-10 md:space-y-12">
        {mockPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
