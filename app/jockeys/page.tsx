"use client";

import { useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ClientTable } from "@/components/ClientTable";
import { useClients } from "@/lib/use-clients";

export default function JockeysPage() {
  const { clients, isLoaded, toggleStatus } = useClients("jockey");
  const [showAddForm, setShowAddForm] = useState(false);

  if (!isLoaded) {
    return <div className="text-editorial">Loading...</div>;
  }

  const activeCount = clients.filter((c) => c.status === "active").length;

  return (
    <>
      <PageHeader
        eyebrow="Clients · Jockeys"
        title="Jockeys"
        description={`${activeCount} active jockey${activeCount !== 1 ? "s" : ""}. Add new clients, edit profiles, manage status and access each client's approved media library.`}
        actions={
          <Link
            href="/jockeys/new"
            className="rounded-sm border border-gold bg-gold/10 px-4 py-2 text-sm font-light text-gold hover:bg-gold/20 hover:text-bone transition"
          >
            + Add jockey
          </Link>
        }
      />

      <div className="flex flex-col gap-6">
        <ClientTable clients={clients} clientType="jockey" />
      </div>
    </>
  );
}
