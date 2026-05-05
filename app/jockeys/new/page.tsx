"use client";

import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { ClientForm } from "@/components/ClientForm";
import { useClients } from "@/lib/use-clients";
import { ClientFormData } from "@/lib/types";

export default function NewJockeyPage() {
  const router = useRouter();
  const { addClient } = useClients();

  const handleSubmit = (data: ClientFormData) => {
    addClient(data);
    router.push("/jockeys");
  };

  return (
    <>
      <PageHeader
        eyebrow="Clients · Jockeys"
        title="Add new jockey"
        description="Enter the jockey's profile information. Instagram and Racing Post are optional reference links only."
      />

      <div className="mx-auto max-w-2xl">
        <div className="editorial-card-padded">
          <ClientForm
            clientType="jockey"
            onSubmit={handleSubmit}
          />
        </div>
      </div>
    </>
  );
}
