import type { examplesContent } from "@/config/content/examples";
import { cn } from "@/utils/cn";

import { CenterOnHash } from "./CenterOnHash";
import { DemoFrame } from "./DemoFrame";

type ExamplesDesktopProps = { content: typeof examplesContent };

/**
 * Examples page on computer (exemples/index.html, layout A and header C): the
 * names of the four sites in their own typeface, then each site shown live on a
 * computer and on a phone.
 */
export function ExamplesDesktop({ content }: ExamplesDesktopProps) {
  return (
    <div className="text-night hidden px-page pb-30 desk:block">
      <CenterOnHash ids={content.projects.map((project) => project.id)} />
      <div className="py-16">
        <h1 className="text-fs-page-title m-0 font-semibold">
          {content.examplesTitle.start}{" "}
          <em className="text-green-deep block font-semibold not-italic">{content.examplesTitle.end}</em>
        </h1>
        <p className="text-fs-examples-sub max-w-examples-sub mt-5.5">{content.examplesIntro}</p>
        <nav
          aria-label={content.namesLabel}
          className="border-night mt-12 flex flex-wrap items-end justify-between gap-8 border-t-(length:--spacing-line) pt-5.5"
        >
          {content.projects.map((project) => (
            <a key={project.id} href={`#${project.id}`} className="group text-night block flex-none font-semibold no-underline">
              <span
                className={cn(
                  "text-fs-demo-name group-hover:text-green-deep block whitespace-nowrap transition-colors duration-300",
                  project.fontClass,
                )}
              >
                {project.name}
              </span>
              <span className="text-fs-demo-trade mt-3 block font-medium">{project.trade}</span>
            </a>
          ))}
        </nav>
      </div>

      {content.projects.map((project, index) => {
        const even = index % 2 === 1;
        return (
          <article
            key={project.id}
            id={project.id}
            className="border-night grid grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] items-center gap-x-(--spacing-project-gap) border-t-(length:--spacing-line) pt-18 pb-24" // integration-allow: layout A of the design (1.45fr / 1fr)
          >
            <div
              className={cn(
                "relative pb-15",
                even ? "order-2 pl-(--spacing-project-phone-room)" : "pr-(--spacing-project-phone-room)",
              )}
            >
              <figure className="rounded-window shadow-project-window outline-night/14 m-0 overflow-hidden bg-white outline">
                <div aria-hidden="true" className="bg-window-bar flex gap-1.5 px-3 py-2.25">
                  <i className="bg-window-dot block size-2.25 rounded-full" />
                  <i className="bg-window-dot block size-2.25 rounded-full" />
                  <i className="bg-window-dot block size-2.25 rounded-full" />
                </div>
                <DemoFrame
                  src={project.demo}
                  title={project.desktopFrameTitle}
                  width={1440}
                  height={900}
                  layout="desktop"
                  className="aspect-desktop-screen"
                />
              </figure>
              <figure
                className={cn(
                  "bg-night rounded-device shadow-project-phone absolute bottom-0 m-0 w-(--spacing-project-phone) p-2",
                  even ? "left-0" : "right-0",
                )}
              >
                <DemoFrame
                  src={project.demo}
                  title={project.phoneFrameTitle}
                  width={390}
                  height={844}
                  layout="desktop"
                  className="aspect-phone-screen rounded-device-screen"
                />
              </figure>
            </div>
            <div>
              <p
                className={cn(
                  "text-fs-project-status m-0 font-bold",
                  project.client ? "bg-green text-night rounded-swatch inline-block px-2.5 py-1.25" : "text-green-deep",
                )}
              >
                {project.status}
              </p>
              <h2 className="text-fs-project-title mt-2.5 font-semibold">{project.name}</h2>
              <p className="text-fs-project-text mt-4.5 font-medium">{project.text}</p>
              <p className="text-fs-project-more mt-2.5">{project.more}</p>
              <dl className="border-night mt-6 flex flex-wrap gap-x-7.5 gap-y-3.5 border-t-(length:--spacing-line) pt-4">
                <div>
                  <dt className="text-fs-fact-label font-bold">{content.factLabels.font}</dt>
                  <dd className="text-fs-fact mt-1 flex items-center gap-2">
                    <b aria-hidden="true" className={cn("text-fs-fact-aa block", project.aaClass)}>
                      {content.fontSample}
                    </b>
                    {project.fonts}
                  </dd>
                </div>
                <div>
                  <dt className="text-fs-fact-label font-bold">{content.factLabels.colours}</dt>
                  <dd className="text-fs-fact mt-1 flex items-center gap-0">
                    {project.swatches.map((swatch) => (
                      <i
                        key={swatch}
                        className={cn("border-night -mr-(--spacing-line) block size-5.5 border-(length:--spacing-line)", swatch)}
                      />
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="text-fs-fact-label font-bold">{content.factLabels.weight}</dt>
                  <dd className="text-fs-fact mt-1 flex items-center gap-2">{project.weight}</dd>
                </div>
              </dl>
              <p className="text-fs-hint before:bg-green mt-5 font-semibold before:mr-2.25 before:inline-block before:size-2 before:rounded-full before:align-(--spacing-dot-shift)">
                {content.scrollHint}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
