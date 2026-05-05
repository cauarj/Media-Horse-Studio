"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { MediaLibrary } from "@/components/MediaLibrary";
import { useClients } from "@/lib/use-clients";
import { Client } from "@/lib/types";

type ClientMediaPageProps = {
  params: {
    id: string;
  };
};

export default function ClientMediaPage({ params }: ClientMediaPageProps) {
  const { getClient } = useClients();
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
        eyebrow="Client media · Trainers"
        title={`${client.name} — Media library`}
        description="Approved images for this client. Upload, categorise, queue and track usage."
        actions={
          <Link
            href={`/trainers/${client.id}`}
            className="text-gold hover:text-bone transition text-sm font-light underline"
          >
            ← Back to profile
          </Link>
        }
      />

      <MediaLibrary client={client} />
    </>
  );
}
