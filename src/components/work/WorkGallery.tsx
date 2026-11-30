"use client";

import { useState } from "react";
import { workProjects, type Domain } from "@/data/work";
import { ProjectTile } from "@/components/work/ProjectTile";
import { DomainNav } from "@/components/work/DomainNav";

/**
 * Masonry via CSS columns (no dependency): tiles keep their own aspect ratio, so heights are reserved before images
 * load. Changing domain re-keys the grid, which replays the site's `rise` entrance (skipped under reduced motion).
 */
export function WorkGallery() {
  const [domain, setDomain] = useState<Domain>("All Work");
  const projects = domain === "All Work" ? workProjects : workProjects.filter((p) => p.domain === domain);

  return (
    <>
      {projects.length ? (
        <div
          key={domain}
          className="columns-2 gap-3 max-[359px]:columns-1 md:gap-4 lg:columns-3 xl:columns-4"
          aria-live="polite"
        >
          {projects.map((project, i) => (
            <ProjectTile key={project.id} project={project} index={i} />
          ))}
        </div>
      ) : (
        <div className="grid min-h-[50svh] place-items-center text-center">
          <div>
            <p className="text-white/70">No {domain} projects to show yet.</p>
            <button
              type="button"
              onClick={() => setDomain("All Work")}
              className="mt-4 text-sm font-medium text-wa-yellow underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
            >
              View all work
            </button>
          </div>
        </div>
      )}
      <DomainNav selected={domain} onSelect={setDomain} />
    </>
  );
}
