"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { StatusBadge } from "@/components/StatusBadge";
import { useClients } from "@/lib/use-clients";
import { Client } from "@/lib/types";
import { formatDate } from "@/lib/format-date";

type ClientDetailPageProps = {
  params: {
    id: string;
  };
};

export default function ClientDetailPage({ params }: ClientDetailPageProps) {
  const { getClient, toggleStatus } = useClients();
  const [client, setClient] = useState<Client | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const data = getClient(params.id);
    setClient(data || null);
    setIsLoading(false);
  }, [params.id, getClient]);

  if (isLoading) {
    return <div className="text-editorial">Loading...</div>;
  }

  if (!client) {
    return (
      <div className="editorial-card-padded text-center">
        <p className="text-editorial">Client not found.</p>
      </div>
    );
  }

  return (
    <>
      <PageHeader
        eyebrow={`Clients · ${client.type === "jockey" ? "Jockeys" : client.type === "trainer" ? "Trainers" : "Owners"}`}
        title={client.name}
        description={client.display_name}
        actions={
          <div className="flex items-center gap-3">
            <Link
              href={`/${client.type}s/${client.id}/edit`}
              className="rounded-sm border border-gold bg-gold/10 px-4 py-2 text-sm font-light text-gold hover:bg-gold/20 hover:text-bone transition"
            >
              Edit
            </Link>
            <button
              onClick={() => toggleStatus(client.id)}
              className="rounded-sm border border-editorial/30 bg-editorial/5 px-4 py-2 text-sm font-light text-editorial hover:border-editorial/60 hover:bg-editorial/10 transition"
            >
              {client.status === "active" ? "Pause" : "Activate"}
            </button>
          </div>
        }
      />

      <div className="grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2 flex flex-col gap-10">
          <section>
            <SectionHeading
              eyebrow="Profile"
              title="Client information"
              description={
                client.notes || "No additional notes on file."
              }
            />

            <div className="editorial-card-padded grid gap-6 md:grid-cols-2">
              <div className="flex flex-col gap-2">
                <span className="editorial-eyebrow">Full name</span>
                <span className="text-bone">{client.name}</span>
              </div>

              <div className="flex flex-col gap-2">
                <span className="editorial-eyebrow">Display name</span>
                <span className="text-bone">{client.display_name}</span>
              </div>

              <div className="flex flex-col gap-2">
                <span className="editorial-eyebrow">Country</span>
                <span className="text-bone">{client.country || "—"}</span>
              </div>

              <div className="flex flex-col gap-2">
                <span className="editorial-eyebrow">Status</span>
                <StatusBadge status={client.status} />
              </div>

              {client.instagram && (
                <div className="flex flex-col gap-2">
                  <span className="editorial-eyebrow">Instagram</span>
                  <a
                    href={`https://instagram.com/${client.instagram.replace("@", "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold hover:text-bone transition underline text-sm"
                  >
                    {client.instagram}
                  </a>
                  <p className="text-xs text-editorial">Reference only · never auto-scraped</p>
                </div>
              )}

              {client.racing_post_url && (
                <div className="flex flex-col gap-2">
                  <span className="editorial-eyebrow">Racing Post</span>
                  <a
                    href={client.racing_post_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold hover:text-bone transition underline text-sm"
                  >
                    View profile
                  </a>
                </div>
              )}
            </div>
          </section>
        </div>

        <div className="flex flex-col gap-6">
          <section>
            <SectionHeading eyebrow="Media" title="Client library" />
            <Link
              href={`/${client.type}s/${client.id}/media`}
              className="editorial-card-padded block hover:bg-bone/[0.06] transition"
            >
              <span className="editorial-eyebrow">Approved images</span>
              <p className="mt-3 text-sm text-bone">
                View and manage approved media for this client.
              </p>
              <p className="mt-3 text-xs text-gold">
                → Open media library
              </p>
            </Link>
          </section>

          <section>
            <SectionHeading eyebrow="Metadata" title="Record info" />
            <div className="editorial-card-padded flex flex-col gap-4 text-xs">
              <div>
                <span className="editorial-eyebrow block mb-1">Created</span>
                <span className="text-editorial">
                  {formatDate(client.created_at)}
                </span>
              </div>
              <div>
                <span className="editorial-eyebrow block mb-1">Last updated</span>
                <span className="text-editorial">
                  {formatDate(client.updated_at)}
                </span>
              </div>
              <div>
                <span className="editorial-eyebrow block mb-1">Client ID</span>
                <span className="text-editorial font-mono">{client.id}</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
