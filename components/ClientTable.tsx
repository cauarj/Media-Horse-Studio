"use client";

import Link from "next/link";
import { Client, ClientType } from "@/lib/types";
import { StatusBadge } from "./StatusBadge";

type ClientTableProps = {
  clients: Client[];
  clientType: ClientType;
};

export function ClientTable({ clients, clientType }: ClientTableProps) {
  if (clients.length === 0) {
    return (
      <div className="editorial-card-padded text-center">
        <p className="text-sm text-editorial">No clients yet.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-bone/10">
            <th className="px-6 py-4 text-left">
              <span className="editorial-eyebrow">Name</span>
            </th>
            <th className="px-6 py-4 text-left">
              <span className="editorial-eyebrow">Display Name</span>
            </th>
            <th className="px-6 py-4 text-left">
              <span className="editorial-eyebrow">Country</span>
            </th>
            <th className="px-6 py-4 text-left">
              <span className="editorial-eyebrow">Status</span>
            </th>
            <th className="px-6 py-4 text-right">
              <span className="editorial-eyebrow">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-bone/5">
          {clients.map((client) => (
            <tr
              key={client.id}
              className="hover:bg-bone/[0.02] transition-colors"
            >
              <td className="px-6 py-4">
                <span className="text-bone">{client.name}</span>
              </td>
              <td className="px-6 py-4">
                <span className="text-editorial">{client.display_name}</span>
              </td>
              <td className="px-6 py-4">
                <span className="text-editorial">{client.country || "—"}</span>
              </td>
              <td className="px-6 py-4">
                <StatusBadge status={client.status} />
              </td>
              <td className="px-6 py-4 text-right">
                <div className="flex items-center justify-end gap-2">
                  <Link
                    href={`/${clientType}s/${client.id}`}
                    className="text-gold hover:text-bone transition-colors text-xs font-light underline"
                  >
                    View
                  </Link>
                  <span className="text-bone/20">·</span>
                  <Link
                    href={`/${clientType}s/${client.id}/edit`}
                    className="text-gold hover:text-bone transition-colors text-xs font-light underline"
                  >
                    Edit
                  </Link>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
