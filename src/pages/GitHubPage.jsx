import { useEffect, useState } from "react";

export default function GitHubPage() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchRepos() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          "https://api.github.com/users/chaudhariyash0295-star/repos?per_page=100&sort=updated",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("GitHub API request failed");
        }

        const data = await response.json();
        setRepos(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Repositories load nahi hui.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchRepos();
    return () => controller.abort();
  }, [retry]);

  return (
    <section className="min-h-screen bg-slate-900 p-6 text-white">
      <h1 className="mb-6 text-4xl font-bold text-cyan-400">
        My GitHub Repositories
      </h1>

      {loading && <p>Loading repositories...</p>}

      {error && (
        <div>
          <p>{error}</p>
          <button
            className="mt-4 rounded bg-cyan-400 px-4 py-2 text-black"
            onClick={() => setRetry(retry + 1)}
          >
            Retry
          </button>
        </div>
      )}

      {!loading && !error && repos.length === 0 && (
        <p>No public repositories found.</p>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {!loading && !error && repos.map((repo) => (
          <article
            key={repo.id}
            className="rounded-xl border border-slate-700 bg-slate-800 p-5"
          >
            <h2 className="text-xl font-bold text-cyan-400">
              {repo.name}
            </h2>

            <p className="my-3 text-slate-300">
              {repo.description || "No description"}
            </p>

            <p>Language: {repo.language || "Not specified"}</p>
            <p>⭐ {repo.stargazers_count}</p>

            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-cyan-400 underline"
            >
              View Repository
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}