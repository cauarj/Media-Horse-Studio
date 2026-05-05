import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { StatCard } from "@/components/StatCard";

const ROSTER_STATS = [
  { label: "Active Jockeys", value: 0, hint: "No clients yet" },
  { label: "Active Trainers", value: 0, hint: "No clients yet" },
  { label: "Active Owners", value: 0, hint: "No clients yet" },
];

const RACE_STATS = [
  { label: "Races for tomorrow", value: 0, hint: "Run a search to populate" },
  { label: "Racecards pending approval", value: 0 },
  { label: "Racecards generated", value: 0 },
  { label: "Winning cards pending", value: 0 },
];

const QUALITY_STATS = [
  { label: "Clients with missing info", value: 0 },
  { label: "Clients without approved images", value: 0 },
  { label: "Images queued for use", value: 0 },
  { label: "Images recently used", value: 0 },
];

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        eyebrow="Dashboard"
        title="Today at the studio"
        description="A daily editorial overview of the operation. Numbers shown here are placeholder mocks until the data layer is connected in a later phase."
      />

      <div className="flex flex-col gap-12">
        <section>
          <SectionHeading
            eyebrow="Roster"
            title="Active clients"
            description="Headcount across the three client categories."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ROSTER_STATS.map((stat) => (
              <StatCard
                key={stat.label}
                label={stat.label}
                value={stat.value}
                hint={stat.hint}
                tone="gold"
              />
            ))}
          </div>
        </section>

        <section>
          <SectionHeading
            eyebrow="Production"
            title="Races and assets"
            description="What is in the pipeline today."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RACE_STATS.map((stat) => (
              <StatCard
                key={stat.label}
                label={stat.label}
                value={stat.value}
                hint={stat.hint}
              />
            ))}
          </div>
        </section>

        <section>
          <SectionHeading
            eyebrow="Quality control"
            title="Brand and media health"
            description="Signals to keep the studio operating at premium standard."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {QUALITY_STATS.map((stat) => (
              <StatCard
                key={stat.label}
                label={stat.label}
                value={stat.value}
                tone="muted"
              />
            ))}
          </div>
        </section>

        <section className="editorial-card-padded flex flex-col gap-3">
          <span className="editorial-eyebrow">Studio principle</span>
          <p className="font-serif text-2xl leading-snug text-bone">
            AI accelerates. Media Horse approves. The client receives premium
            work.
          </p>
          <p className="text-sm text-editorial">
            The studio never fully automates critical decisions. Race data, image
            choices and final exports always pass through manual review.
          </p>
        </section>
      </div>
    </>
  );
}
