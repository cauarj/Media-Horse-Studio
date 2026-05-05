"use client";

import { useState, useEffect } from "react";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { RaceSearchControls } from "@/components/RaceSearchControls";
import { ManualRaceEntryForm } from "@/components/ManualRaceEntryForm";
import { RaceReviewTable } from "@/components/RaceReviewTable";
import { useRaces } from "@/lib/use-races";
import { useClients } from "@/lib/use-clients";
import { getProvider } from "@/lib/providers";
import { ProviderId, RaceStatus } from "@/lib/types";

export default function RacecardsPage() {
  const { races, isLoaded, error, addCandidates, addManualRace, updateRace, deleteRace, dismissError } = useRaces();
  const { clients, isLoaded: clientsLoaded } = useClients();
  const [isSearching, setIsSearching] = useState(false);
  const [showManualForm, setShowManualForm] = useState(false);

  const handleSearch = async (input: {
    providerId: ProviderId;
    range: { start: string; end: string };
  }) => {
    setIsSearching(true);
    try {
      const provider = getProvider(input.providerId);
      const result = await provider.search({
        range: input.range,
        clients: clients,
      });

      if (result.candidates && result.candidates.length > 0) {
        addCandidates(result.candidates);
      }
    } catch (err) {
      console.error("Search error:", err);
    } finally {
      setIsSearching(false);
    }
  };

  const handleAddManual = (data: any) => {
    const newRace = addManualRace(data);
    if (newRace) {
      setShowManualForm(false);
    }
  };

  const handleStatusChange = (id: string, status: RaceStatus) => {
    updateRace(id, { status });
  };

  const handleDeleteRace = (id: string) => {
    if (confirm("Are you sure you want to delete this race?")) {
      deleteRace(id);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Production · Racecards"
        title="Racecards"
        description="Search upcoming races, review and approve race data, then generate premium racecards using approved client images."
      />

      <div className="flex flex-col gap-10">
        <section>
          <SectionHeading
            eyebrow="Workflow"
            title="Search · Review · Approve · Generate"
            description="The studio finds candidate races, the operator reviews and approves, and only approved races become racecards."
          />
          <div className="grid gap-4 md:grid-cols-4">
            {[
              {
                step: "01",
                title: "Search",
                detail: "Pick a date range and run the active data provider.",
              },
              {
                step: "02",
                title: "Review",
                detail: "Inline-edit, mark as needs review, skip or approve.",
              },
              {
                step: "03",
                title: "Select image",
                detail:
                  "Pick an approved image from the client's media library.",
              },
              {
                step: "04",
                title: "Generate",
                detail: "Export racecard files, organised and with metadata.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="editorial-card-padded flex flex-col gap-3"
              >
                <span className="editorial-eyebrow">{item.step}</span>
                <h3 className="font-serif text-xl text-bone">{item.title}</h3>
                <p className="text-sm leading-relaxed text-editorial">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading
            eyebrow="Search"
            title="Race search and review"
            description="Search for upcoming races from available data providers or add races manually."
          />

          {!clientsLoaded ? (
            <EmptyState
              eyebrow="Loading"
              title="Loading clients..."
              description="Please wait while we load your clients."
              hint="Phase 4 · Interactive search"
            />
          ) : clients.length === 0 ? (
            <EmptyState
              eyebrow="No clients"
              title="No active clients found"
              description="Add or activate at least one client before searching for races."
              hint="Phase 4 · Interactive search"
            />
          ) : (
            <>
              {!showManualForm && (
                <RaceSearchControls
                  isSearching={isSearching}
                  onSearch={handleSearch}
                  onAddManual={() => setShowManualForm(true)}
                />
              )}

              {showManualForm && (
                <ManualRaceEntryForm
                  clients={clients}
                  onSubmit={handleAddManual}
                  onCancel={() => setShowManualForm(false)}
                />
              )}

              {isLoaded && (
                <div className="mt-6">
                  <div className="mb-4">
                    <h3 className="text-sm font-light text-bone">
                      Review candidates
                    </h3>
                  </div>
                  <RaceReviewTable
                    races={races}
                    error={error}
                    onStatusChange={handleStatusChange}
                    onDelete={handleDeleteRace}
                    onDismissError={dismissError}
                  />
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </>
  );
}
