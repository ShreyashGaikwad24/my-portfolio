import { ArthaVerseDetails } from "@/features/projects/ArthaVerseDetails";
import { CargoLoopDetails } from "@/features/projects/cargoloop";
import { DkdFruitsDetails } from "@/features/projects/DkdFruitsDetails";
import { SafeAiDetails } from "@/features/projects/SafeAiDetails";
import { SwasthyaSetuDetails } from "@/features/projects/SwasthyaSetuDetails";
import { notFound } from "next/navigation";

export const metadata = {
  title: "Projects | Software Engineer - Shreyash Gaikwad",
  description: "Detailed project showcases by Shreyash Gaikwad.",
};

interface ProjectParams {
  slug: string;
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<ProjectParams>;
}) {
  const { slug } = await params;

  if (slug === "dkd-fruits") {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <main>
          <DkdFruitsDetails />
        </main>
      </div>
    );
  }

  if (slug === "arthaverse") {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <main>
          <ArthaVerseDetails />
        </main>
      </div>
    );
  }

  if (slug === "swasthya-setu") {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <main>
          <SwasthyaSetuDetails />
        </main>
      </div>
    );
  }

  if (slug === "safe-ai") {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <main>
          <SafeAiDetails />
        </main>
      </div>
    );
  }

  if (slug === "cargoloop") {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <main>
          <CargoLoopDetails />
        </main>
      </div>
    );
  }

  notFound();
}