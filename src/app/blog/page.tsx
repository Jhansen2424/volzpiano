import BlogIndexClient from "./BlogIndexClient";
import { getIndexPosts } from "./index-posts";

// Re-render the index hourly so scheduled posts appear without redeploys.
export const revalidate = 3600;

export default function BlogIndexPage() {
  return <BlogIndexClient posts={getIndexPosts()} />;
}
