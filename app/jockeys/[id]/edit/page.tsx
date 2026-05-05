"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { ClientForm } from "@/components/ClientForm";
import { useClients } from "@/lib/use-clients";
import { Client, ClientFormData } from "@/lib/types";

type EditJockeyPageProps = {
  params: {
    id: string;
  };
};

export default function EditJockeyPage({ params }: EditJockeyPageProps) {
  const router = useRouter();
  const { getClient, updateClient } = useClients();
  const [client, setClient] = useState<Client | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const data = getClient(params.id);
    setClient(data || null);
    setIsLoading(false);
  }, [params.id, getClient]);

  const handleSubmit = (data: ClientFormData) => {
    updateClient(params.id, data);
    router.push(`/jockeys/${params.id}`);
  };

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
        eyebrow="Clients · Jockeys"
        title="Edit jockey"
        description={`Update profile for ${client.name}.`}
      />

      <div className="mx-auto max-w-2xl">
        <div className="editorial-card-padded">
          <ClientForm
            clientType="jockey"
            initialData={client}
            onSubmit={handleSubmit}
          />
        </div>
      </div>
    </>
  );
}
