export type Repo = {
  name: string;
  description: string;
  image: string;
  href: string;
};

// Repos shown on /five-repos. Previews are the repos' own GitHub social cards (2:1), saved in public/images/repos.
export const repos: Repo[] = [
  {
    name: "CodeGraph",
    description:
      "Maps your codebase ahead of time, so your coding agent asks one question instead of opening file after file. Runs on your own machine.",
    image: "/images/repos/codegraph.png",
    href: "https://github.com/colbymchenry/codegraph",
  },
  {
    name: "Ponytail",
    description:
      "Makes your agent think like the laziest senior developer in the room. It writes the least code that does the job.",
    image: "/images/repos/ponytail.png",
    href: "https://github.com/DietrichGebert/ponytail",
  },
  {
    name: "Airship",
    description:
      "A visual editor for the app you already have running. Select an element, describe the change, and your agent edits the source.",
    image: "/images/repos/airship.png",
    href: "https://github.com/0xnyn/airship",
  },
  {
    name: "ASD-STE100 skill",
    description:
      "Rewrites vague instructions using Simplified Technical English, the standard written so aircraft manuals can't be misread.",
    image: "/images/repos/asd-ste100-skill.png",
    href: "https://github.com/danyuchn/asd-ste100-skill",
  },
  {
    name: "i-have-adhd",
    description:
      "Stops your agent from burying the answer. The action comes first, the steps are numbered, and the filler is gone.",
    image: "/images/repos/i-have-adhd.png",
    href: "https://github.com/ayghri/i-have-adhd",
  },
];
