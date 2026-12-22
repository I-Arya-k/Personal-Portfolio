import type { ProjectDemoType } from "@/data/projects";

export type ArtworkVariant = 0 | 1 | 2;

export default function ProjectArtwork({
  type,
  variant = 0
}: {
  type: ProjectDemoType;
  variant?: ArtworkVariant;
}) {
  if (type === "shangrila") {
    if (variant === 1) {
      return (
        <div
          className="ring-poster bg-gradient-to-br from-[#0f3b36] via-[#134e48] to-[#0b2724] text-[#f3ede4]"
          aria-hidden="true"
        >
          <span className="ring-kicker text-[#9cd4c8]">01 · SHANGRI-LA</span>
          <div className="my-auto">
            <p className="font-serif text-[17px] leading-[1.15] font-normal tracking-tight">
              Shangri-La Globe Travels
            </p>
            <p className="mt-1.5 text-[11px] leading-snug text-[#d2e7e2]/85">
              Tour packages, travel services &amp; destination galleries.
            </p>
          </div>
          <div className="flex items-center justify-between text-[9.5px] uppercase tracking-wider text-[#9cd4c8]/90">
            <span>Client · 2025</span>
            <span>HTML · PHP</span>
          </div>
        </div>
      );
    }

    if (variant === 2) {
      return (
        <div
          className="ring-poster bg-gradient-to-br from-[#f4efe6] via-[#e7dfd1] to-[#d9cebc] text-[#1f1d1a]"
          aria-hidden="true"
        >
          <span className="ring-kicker text-[#756e66]">TRAVEL AGENCY · 01</span>
          <div className="my-auto flex flex-col gap-1.5">
            <span className="inline-block w-fit px-2 py-0.5 rounded-full bg-[#1f1d1a] text-[#f4efe6] text-[8.5px] font-semibold tracking-wider uppercase">
              Content Panel
            </span>
            <p className="font-serif text-[17px] leading-[1.12]">
              Shangri-La Globe
            </p>
            <p className="text-[10.5px] leading-snug text-[#5c554d]">
              Responsive multi-page UI + PHP media uploads.
            </p>
          </div>
          <span className="text-[9.5px] tracking-wider uppercase text-[#756e66]">
            Frontend &amp; Layouts
          </span>
        </div>
      );
    }

    return (
      <div
        className="ring-poster bg-gradient-to-b from-[#6ea8ad] via-[#83aa99] to-[#2c544b] text-[#f7f3e9]"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between">
          <span className="ring-kicker text-white/90">01 · SHANGRI-LA</span>
          <span className="w-4 h-4 rounded-full bg-[#f5dfb0] shadow-sm" />
        </div>
        <div className="my-auto">
          <p className="font-serif text-[18px] leading-[1.1] tracking-tight">
            Tour Packages &amp; Galleries
          </p>
          <p className="mt-1.5 text-[10.5px] leading-snug text-white/85">
            Multi-page client website built for mobile &amp; desktop.
          </p>
        </div>
        <span className="text-[9.5px] uppercase tracking-wider text-white/85">
          Client · Nepal · 2025
        </span>
      </div>
    );
  }

  if (type === "aabha") {
    if (variant === 1) {
      return (
        <div
          className="ring-poster bg-gradient-to-br from-[#172133] via-[#1f2e47] to-[#111827] text-[#eef2f8]"
          aria-hidden="true"
        >
          <span className="ring-kicker text-[#8fb4ff]">02 · AABHA GROUP</span>
          <div className="my-auto">
            <p className="text-[14px] leading-[1.22] font-semibold tracking-tight">
              Media, Advertising,
              <br />
              IT Hardware &amp;
              <br />
              Consultancy.
            </p>
            <div className="mt-2.5 flex gap-1.5">
              <span className="h-1 flex-1 rounded-full bg-[#d4a373]" />
              <span className="h-1 flex-1 rounded-full bg-[#8fb4ff]" />
              <span className="h-1 flex-1 rounded-full bg-[#9ec5ab]" />
              <span className="h-1 flex-1 rounded-full bg-[#e5989b]" />
            </div>
          </div>
          <span className="text-[9.5px] tracking-wider uppercase text-[#94a3b8]">
            4 Divisions · Client
          </span>
        </div>
      );
    }

    if (variant === 2) {
      return (
        <div
          className="ring-poster bg-gradient-to-br from-[#1c1a17] via-[#28231e] to-[#141210] text-[#f3ede4]"
          aria-hidden="true"
        >
          <span className="ring-kicker text-[#ffb21e]">AABHA GROUP · 02</span>
          <div className="my-auto">
            <span className="font-serif text-[26px] leading-none text-[#ffb21e] block mb-1.5">
              Aa
            </span>
            <p className="text-[11px] leading-snug text-[#dcd5cb]">
              Corporate layouts, interactive UI, and PHP admin asset uploads.
            </p>
          </div>
          <span className="text-[9.5px] uppercase tracking-wider text-[#a89f94]">
            HTML · CSS · JS · PHP
          </span>
        </div>
      );
    }

    return (
      <div
        className="ring-poster bg-gradient-to-br from-[#f2b788] via-[#e08d72] to-[#b37689] text-[#24192a]"
        aria-hidden="true"
      >
        <span className="ring-kicker text-[#3a2844]/80">02 · CLIENT SITE</span>
        <div className="my-auto flex flex-col gap-1.5">
          <p className="font-semibold text-[18px] leading-[1.08] tracking-tight">
            Aabha Group
            <span className="block text-[10px] font-medium uppercase tracking-wider opacity-75">
              Pvt. Ltd.
            </span>
          </p>
          <p className="text-[10.5px] leading-snug text-[#24192a]/85">
            Four corporate divisions unified under responsive sections.
          </p>
          <div className="mt-1 flex gap-1">
            <span className="h-1 flex-1 rounded-full bg-[#382745]" />
            <span className="h-1 flex-1 rounded-full bg-[#cf9d56]" />
            <span className="h-1 flex-1 rounded-full bg-[#68978f]" />
            <span className="h-1 flex-1 rounded-full bg-[#f4ebdf]" />
          </div>
        </div>
        <span className="text-[9px] font-semibold uppercase tracking-wider text-[#24192a]/75">
          Media · Tech · Consultancy
        </span>
      </div>
    );
  }

  if (type === "edunexus") {
    if (variant === 1) {
      return (
        <div
          className="ring-poster bg-gradient-to-br from-[#dbeafe] via-[#ede9fe] to-[#fce7f3] text-[#1e1b2e]"
          aria-hidden="true"
        >
          <span className="ring-kicker text-[#5b4b8a]">03 · EDUNEXUS LMS</span>
          <div className="my-auto">
            <p className="font-serif text-[18px] leading-[1.1] font-normal">
              EduNexus
            </p>
            <p className="mt-1.5 text-[11px] leading-snug text-[#3d365a]">
              Course catalog, student enrollment, lessons &amp; quizzes.
            </p>
          </div>
          <span className="text-[9.5px] font-medium uppercase tracking-wider text-[#5b4b8a]">
            ASP.NET Core MVC · SQLite
          </span>
        </div>
      );
    }

    if (variant === 2) {
      return (
        <div
          className="ring-poster bg-gradient-to-br from-[#141418] via-[#1c1d24] to-[#0f1014] text-[#f5f3ef]"
          aria-hidden="true"
        >
          <span className="ring-kicker text-[#a5b4fc]">EDUNEXUS · 03</span>
          <div className="my-auto space-y-1.5">
            <div className="flex items-center justify-between text-[10px] bg-white/10 px-2 py-1.5 rounded-md">
              <span>Enrollment</span>
              <span className="text-[#a5b4fc] font-medium">Courses</span>
            </div>
            <div className="flex items-center justify-between text-[10px] bg-white/10 px-2 py-1.5 rounded-md">
              <span>Access Control</span>
              <span className="text-[#86efac] font-medium">Role-Based</span>
            </div>
          </div>
          <span className="text-[9.5px] tracking-wider uppercase text-white/60">
            C# · MVC · SQLite
          </span>
        </div>
      );
    }

    return (
      <div
        className="ring-poster bg-gradient-to-br from-[#433d8b] via-[#2e2968] to-[#1e1a46] text-[#f4f3fb]"
        aria-hidden="true"
      >
        <span className="ring-kicker text-[#c4b5fd]">03 · ACADEMIC LMS</span>
        <div className="my-auto rounded-lg bg-black/25 p-2.5 border border-white/10">
          <p className="font-serif text-[16px] leading-tight">EduNexus</p>
          <p className="mt-1 text-[10px] leading-snug text-white/80">
            Structured lessons, quizzes &amp; role permissions in SQLite.
          </p>
        </div>
        <span className="text-[9.5px] uppercase tracking-wider text-[#c4b5fd]">
          Full-Stack Learning
        </span>
      </div>
    );
  }

  if (variant === 1) {
    return (
      <div
        className="ring-poster bg-gradient-to-br from-[#2d4a3e] via-[#1e352b] to-[#13221c] text-[#eef5f0]"
        aria-hidden="true"
      >
        <span className="ring-kicker text-[#a7d7b8]">04 · CREATIVE NEXUS</span>
        <div className="my-auto">
          <p className="text-[14px] leading-[1.2] font-medium tracking-tight">
            Creative Nexus Club
          </p>
          <p className="mt-1.5 text-[10.5px] leading-snug text-[#d1e5d8]">
            Discover student clubs, activities &amp; creative experiences in Nepal.
          </p>
        </div>
        <span className="text-[9.5px] uppercase tracking-wider text-[#a7d7b8]">
          HTML · CSS · JS
        </span>
      </div>
    );
  }

  if (variant === 2) {
    return (
      <div
        className="ring-poster bg-gradient-to-br from-[#fdf8f0] via-[#f4e8d8] to-[#e9d5be] text-[#24201c]"
        aria-hidden="true"
      >
        <span className="ring-kicker text-[#9c6644]">DISCOVERY SITE · 04</span>
        <div className="my-auto">
          <p className="font-serif text-[17px] leading-[1.12] mb-1.5">
            Creative Nexus Club
          </p>
          <p className="text-[10.5px] leading-snug text-[#6b5b4e]">
            Multi-page layouts &amp; responsive browsing with zero frameworks.
          </p>
        </div>
        <span className="text-[9.5px] uppercase tracking-wider text-[#9c6644]">
          Academic Frontend
        </span>
      </div>
    );
  }

  return (
    <div
      className="ring-poster bg-gradient-to-br from-[#eba898] via-[#d98478] to-[#b86762] text-[#26181a]"
      aria-hidden="true"
    >
      <span className="ring-kicker text-[#26181a]/75">04 · ACADEMIC</span>
      <div className="my-auto">
        <p className="font-serif text-[17px] leading-[1.1]">
          Creative Nexus Club
        </p>
        <p className="mt-1 text-[10.5px] leading-snug text-[#26181a]/85">
          Clubs, events &amp; creative experiences across Nepal.
        </p>
        <div className="mt-2 flex flex-wrap gap-1">
          <span className="px-1.5 py-0.5 rounded bg-[#26181a]/15 text-[8.5px] font-medium">
            Clubs
          </span>
          <span className="px-1.5 py-0.5 rounded bg-[#26181a]/15 text-[8.5px] font-medium">
            Activities
          </span>
          <span className="px-1.5 py-0.5 rounded bg-[#26181a]/15 text-[8.5px] font-medium">
            Events
          </span>
        </div>
      </div>
      <span className="text-[9.5px] font-medium uppercase tracking-wider text-[#26181a]/75">
        HTML · CSS · JavaScript
      </span>
    </div>
  );
}
