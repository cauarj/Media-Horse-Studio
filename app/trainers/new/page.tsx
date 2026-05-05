"use client";

import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { ClientForm } from "@/components/ClientForm";
import { useClients } from "@/lib/use-clients";
import { ClientFormData } from "@/lib/types";

export default function NewTrainerPage() {
  const router = useRouter();
  const { addClient } = useClients();

  const handleSubmit = (data: ClientFormData) => {
    addClient(data);
    router.push("/trainers");
  };

  return (
    <>
      <PageHeader
        eyebrow="Clients · Trainers"
        title="Add new trainer"
        description="Enter the trainer's profile information. Instagram and Racing Post are optional reference links only."
      />

      <div className="mx-auto max-w-2xl">
        <div className="editorial-card-padded">
          <ClientForm
            clientType="trainer"
            onSubmit={handleSubmit}
          />
        </div>
      </div>
    </>
  );
}
