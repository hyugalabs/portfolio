import Image from "next/image";
import { ArrowUpRight } from "@/components/icons/arrow-up-right";
import type { Repo } from "@/data/repos";

export function RepoRow({ name, description, image, href, preload }: Repo & { preload?: boolean }) {
  return (
    <li className="group relative grid grid-cols-1 items-center gap-6 py-10 md:grid-cols-2 md:gap-12 lg:py-14">
      <div className="relative aspect-2/1 overflow-hidden rounded-2xl ring-1 ring-offwhite/10 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:ring-coral/40 group-has-[a:focus-visible]:ring-2 group-has-[a:focus-visible]:ring-coral motion-reduce:transition-none">
        <Image
          src={image}
          alt={`GitHub preview card for ${name}`}
          fill
          preload={preload}
          sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div>
        <h2 className="font-headline text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
          {/* Whole row is clickable via the stretched link */}
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {name}
          </a>
        </h2>
        <p className="mt-4 max-w-md text-base leading-relaxed text-offwhite/70 sm:text-lg">{description}</p>
        <span className="mt-6 inline-flex max-w-full items-center gap-2 font-medium text-coral">
          <span className="min-w-0 break-words">{new URL(href).pathname.slice(1)}</span>
          <ArrowUpRight className="size-4 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </li>
  );
}
