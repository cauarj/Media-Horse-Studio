"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { ClientForm } from "@/components/ClientForm";
import { useClients } from "@/lib/use-clients";
import { Client, ClientFormData } from "@/lib/types";

type EditTrainerPageProps = {
  params: {
    id: string;
  };
};

export default function EditTrainerPage({ params }: EditTrainerPageProps) {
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
    router.push(`/trainers/${params.id}`);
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
        eyebrow="Clients · Trainers"
        title="Edit trainer"
        description={`Update profile for ${client.name}.`}
      />

      <div className="mx-auto max-w-2xl">
        <div className="editorial-card-padded">
          <ClientForm
            clientType="trainer"
            initialData={client}
            onSubmit={handleSubmit}
          />
        </div>
      </div>
    </>
  );
}
