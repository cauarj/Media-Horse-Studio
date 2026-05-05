"use client";

import { useState, useCallback, useEffect } from "react";
import { Client, ClientFormData, ClientType } from "./types";
import { MOCK_CLIENTS } from "./mock-clients";

export function useClients(clientType?: ClientType) {
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("media-horse-clients");
    const data = stored ? JSON.parse(stored) : MOCK_CLIENTS;

    if (clientType) {
      setClients(data.filter((c: Client) => c.type === clientType));
    } else {
      setClients(data);
    }
    setIsLoaded(true);
  }, [clientType]);

  const saveClients = useCallback((updatedClients: Client[]) => {
    localStorage.setItem("media-horse-clients", JSON.stringify(updatedClients));
    setClients(clientType ? updatedClients.filter(c => c.type === clientType) : updatedClients);
  }, [clientType]);

  const addClient = useCallback(
    (data: ClientFormData) => {
      const newClient: Client = {
        ...data,
        id: `${data.type}-${Date.now()}`,
        created_at: new Date(),
        updated_at: new Date(),
      };

      const allClients = localStorage.getItem("media-horse-clients");
      const currentClients = allClients ? JSON.parse(allClients) : MOCK_CLIENTS;
      const updated = [...currentClients, newClient];
      saveClients(updated);
      return newClient;
    },
    [saveClients]
  );

  const updateClient = useCallback(
    (id: string, data: ClientFormData) => {
      const allClients = localStorage.getItem("media-horse-clients");
      const currentClients = allClients ? JSON.parse(allClients) : MOCK_CLIENTS;

      const updated = currentClients.map((c: Client) =>
        c.id === id
          ? {
              ...c,
              ...data,
              updated_at: new Date(),
            }
          : c
      );

      saveClients(updated);
    },
    [saveClients]
  );

  const getClient = useCallback(
    (id: string) => {
      const allClients = localStorage.getItem("media-horse-clients");
      const currentClients = allClients ? JSON.parse(allClients) : MOCK_CLIENTS;
      return currentClients.find((c: Client) => c.id === id);
    },
    []
  );

  const toggleStatus = useCallback(
    (id: string) => {
      const allClients = localStorage.getItem("media-horse-clients");
      const currentClients = allClients ? JSON.parse(allClients) : MOCK_CLIENTS;

      const updated = currentClients.map((c: Client) =>
        c.id === id
          ? {
              ...c,
              status: c.status === "active" ? "paused" : "active",
              updated_at: new Date(),
            }
          : c
      );

      saveClients(updated);
    },
    [saveClients]
  );

  return {
    clients,
    isLoaded,
    addClient,
    updateClient,
    getClient,
    toggleStatus,
  };
}
