import { useEffect, useState } from "react";

function PostFetcher() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchPost = async () => {
      setLoading(true);

      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts/1",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("HTTP error! Status: " + response.status);
        }

        const json = await response.json();
        setData(json);
        setError(null);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err);
          setData(null);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchPost();

    return () => controller.abort();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (data) return <h1>.</h1>;

  return null;
}

export default PostFetcher;
