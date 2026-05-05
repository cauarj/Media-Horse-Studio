"use client";

import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { useClients } from "@/lib/use-clients";
import { useClientMedia } from "@/lib/use-client-media";
import { Client } from "@/lib/types";

const TYPE_LABEL: Record<Client["type"], string> = {
  jockey: "Jockey",
  trainer: "Trainer",
  owner: "Owner",
};

function pluralPath(type: Client["type"]): string {
  return type === "jockey"
    ? "jockeys"
    : type === "trainer"
      ? "trainers"
      : "owners";
}

export default function ClientMediaOverviewPage() {
  const { clients, isLoaded: clientsLoaded } = useClients();
  const { allMedia, isLoaded: mediaLoaded } = useClientMedia();

  if (!clientsLoaded || !mediaLoaded) {
    return <div className="text-editorial">Loading...</div>;
  }

  const summarise = (clientId: string) => {
    const items = allMedia.filter((m) => m.client_id === clientId);
    return {
      total: items.length,
      available: items.filter((m) => m.usage_status === "available").length,
      queued: items.filter((m) => m.usage_status === "queued").length,
      used: items.filter((m) => m.usage_status === "used").length,
      preferred: items.find((m) => m.is_preferred) ?? null,
    };
  };

  const clientsByType = {
    jockey: clients.filter((c) => c.type === "jockey"),
    trainer: clients.filter((c) => c.type === "trainer"),
    owner: clients.filter((c) => c.type === "owner"),
  };

  const noLibraryClients = clients.filter((c) => {
    const s = summarise(c.id);
    return s.total === 0 || s.available + s.queued === 0;
  });

  return (
    <>
      <PageHeader
        eyebrow="Production · Client Media"
        title="Client media library"
        description="Approved images per client. Only images uploaded and approved inside the studio may be used in racecards and winning cards."
      />

      <div className="flex flex-col gap-10">
        <section className="editorial-card-padded flex flex-col gap-3">
          <span className="editorial-eyebrow">Brand safety rule</span>
          <p className="font-serif text-2xl leading-snug text-bone">
            No automatic Instagram scraping.
          </p>
          <p className="text-sm leading-relaxed text-editorial">
            Instagram is stored as a public reference profile only. The studio
            never downloads, scrapes or imports images automatically. Every
            visual asset must be uploaded and approved manually inside each
            client&apos;s media library.
          </p>
        </section>

        {noLibraryClients.length > 0 ? (
          <section>
            <SectionHeading
              eyebrow="Quality control"
              title={`${noLibraryClients.length} client${noLibraryClients.length === 1 ? "" : "s"} without usable images`}
              description="These clients have no available or queued images. Upload at least one before generating racecards or winning cards."
            />
            <div className="rounded-sm border border-gold/40 bg-gold/5 px-5 py-4">
              <ul className="flex flex-wrap gap-2">
                {noLibraryClients.map((c) => (
                  <li key={c.id}>
                    <Link
                      href={`/${pluralPath(c.type)}/${c.id}/media`}
                      className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-ink/40 px-3 py-1.5 text-xs text-bone hover:border-gold hover:bg-gold/10 transition"
                    >
                      <span className="text-gold">{TYPE_LABEL[c.type]}</span>
                      <span>·</span>
                      <span>{c.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        {(["jockey", "trainer", "owner"] as const).map((type) => {
          const list = clientsByType[type];
          if (list.length === 0) return null;
          return (
            <section key={type}>
              <SectionHeading
                eyebrow={`${TYPE_LABEL[type]}s`}
                title={`${TYPE_LABEL[type]} libraries`}
                description={`${list.length} ${TYPE_LABEL[type].toLowerCase()}${list.length === 1 ? "" : "s"} on the roster.`}
              />
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {list.map((client) => {
                  const s = summarise(client.id);
                  const isWarn = s.available + s.queued === 0;
                  return (
                    <Link
                      key={client.id}
                      href={`/${pluralPath(type)}/${client.id}/media`}
                      className={[
                        "editorial-card-padded flex flex-col gap-4 transition hover:bg-bone/[0.04]",
                        isWarn ? "border-gold/30" : "",
                      ].join(" ")}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex flex-col gap-1">
                          <span className="editorial-eyebrow">
                            {TYPE_LABEL[type]}
                          </span>
                          <span className="font-serif text-xl text-bone">
                            {client.name}
                          </span>
                        </div>
                        {s.preferred ? (
                          <span className="rounded-full border border-gold/50 bg-ink px-2 py-0.5 text-[10px] uppercase tracking-editorial text-gold">
                            Preferred set
                          </span>
                        ) : null}
                      </div>

                      <div className="grid grid-cols-3 gap-2 border-t border-bone/10 pt-3 text-xs">
                        <Mini label="Available" value={s.available} accent="racing" />
                        <Mini label="Queued" value={s.queued} accent="gold" />
                        <Mini label="Used" value={s.used} />
                      </div>

                      {isWarn ? (
                        <span className="text-xs text-gold">
                          ⚠ No usable images yet.
                        </span>
                      ) : (
                        <span className="text-xs text-editorial">
                          {s.total} total image{s.total === 1 ? "" : "s"}.
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}

function Mini({
  label,
  value,
  accent,
}: {
  label: string;
  value: number;
  accent?: "racing" | "gold";
}) {
  const color =
    accent === "racing"
      ? "text-racing"
      : accent === "gold"
        ? "text-gold"
        : "text-bone";
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-[10px] uppercase tracking-editorial text-editorial">
        {label}
      </span>
      <span className={`font-serif text-xl ${color}`}>{value}</span>
    </div>
  );
}
