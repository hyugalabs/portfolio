import type { Metadata } from "next";
import { RepoRow } from "@/components/repos/repo-row";
import { repos } from "@/data/repos";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Five Repos for AI Coding",
  description:
    "Five open-source GitHub repos for working with AI coding agents: CodeGraph, Ponytail, Airship, ASD-STE100 skill and i-have-adhd.",
  path: "/five-repos",
  image: {
    url: "/images/og/five-repos.jpg",
    alt: "Hyuga Labs: Five repos. Open-source tools for AI coding agents.",
  },
});

export default function FiveReposPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 pb-24 pt-32 sm:px-6 lg:pt-40">
      <header className="border-b border-offwhite/10 pb-12 lg:pb-16">
        <h1 className="font-headline text-5xl font-bold leading-[0.95] tracking-[-0.035em] sm:text-7xl lg:text-8xl">
          Five <span className="font-accent font-extrabold text-coral">repos.</span>
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-offwhite/70">
          Open-source tools for working with AI coding agents. Pick one to open it on GitHub.
        </p>
      </header>
      <ol className="divide-y divide-offwhite/10">
        {repos.map((repo, i) => (
          <RepoRow key={repo.href} {...repo} preload={i === 0} />
        ))}
      </ol>
    </main>
  );
}
