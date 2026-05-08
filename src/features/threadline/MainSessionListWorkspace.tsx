/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Search,
  ChevronRight,
  ChevronDown,
  Plus,
  Calendar,
  User,
  MoreVertical,
  Activity
} from "lucide-react";

// UI Components
import { 
  Button, 
  Card, 
  Badge, 
  Typography, 
  Input, 
  TableFooter 
} from "../../components/ui";
import { SectionHeader } from "../../components/shared/SectionHeader";
import { cn } from "../../lib/utils";

// Domain
import { MOCK_CLIENTS, MOCK_CLIENT_DATA } from "./mockData";

export function MainSessionListWorkspace() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [rpp, setRpp] = useState(10);

  const allSessions = MOCK_CLIENTS.flatMap(client => {
    const clientData = MOCK_CLIENT_DATA[client.id] || { sessions: [] };
    return clientData.sessions.map(session => ({
      ...session,
      clientName: client.name,
      clientId: client.id,
      clinicians: client.clinicians
    }));
  });

  const filtered = allSessions.filter(s => 
    s.clientName.toLowerCase().includes(search.toLowerCase()) || 
    s.focus.toLowerCase().includes(search.toLowerCase()) ||
    s.clinicians.some(cl => cl.toLowerCase().includes(search.toLowerCase()))
  );

  const pagedItems = filtered.slice(page * rpp, (page + 1) * rpp);
  const total = Math.ceil(filtered.length / rpp);

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Sessions"
        subtitle="Monitor and manage all client sessions in one place"
        small
        actions={
            <Button variant="brand">
                <Plus size={18} /> New Session
            </Button>
        }
      />

      <Card className="overflow-hidden border-divider">
        <div className="p-6 bg-gray-50/30 border-b border-divider flex justify-end">
             <div className="relative w-full md:w-[320px]">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-disabled" />
                <Input 
                    placeholder="Search by client, focus..." 
                    className="pl-10"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
             </div>
        </div>

        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead>
                    <tr className="bg-gray-50 border-b border-divider">
                        <th className="px-6 py-4"><Typography variant="label-micro" className="text-text-primary uppercase">Session Focus</Typography></th>
                        <th className="px-6 py-4"><Typography variant="label-micro" className="text-text-primary uppercase">Client</Typography></th>
                        <th className="px-6 py-4"><Typography variant="label-micro" className="text-text-primary uppercase">Clinicians</Typography></th>
                        <th className="px-6 py-4"><Typography variant="label-micro" className="text-text-primary uppercase">Date</Typography></th>
                        <th className="px-6 py-4 text-right"><Typography variant="label-micro" className="text-text-primary uppercase">Actions</Typography></th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-divider">
                    {pagedItems.map((session, i) => (
                        <tr key={i} className="hover:bg-gray-50 transition-colors group cursor-pointer">
                            <td className="px-6 py-5">
                                <div className="space-y-0.5">
                                    <Typography variant="body" className="font-bold text-primary">{session.focus}</Typography>
                                    <Typography variant="code" className="text-[10px] text-text-disabled uppercase">Session #{session.id}</Typography>
                                </div>
                            </td>
                            <td className="px-6 py-5">
                                <div className="space-y-0.5">
                                    <Typography variant="body-sm" className="font-bold">{session.clientName}</Typography>
                                    <Typography variant="code" className="text-[10px] text-text-disabled uppercase">ID: {session.clientId}</Typography>
                                </div>
                            </td>
                            <td className="px-6 py-5">
                                <div className="flex flex-wrap gap-1.5">
                                    {session.clinicians.map((cl, idx) => (
                                        <Badge key={idx} variant="soft" className="px-2 py-0">{cl}</Badge>
                                    ))}
                                </div>
                            </td>
                            <td className="px-6 py-5">
                                <div className="flex items-center gap-2 text-text-secondary">
                                    <Calendar size={14} className="text-text-disabled" />
                                    <Typography variant="body-sm">{session.date}</Typography>
                                </div>
                            </td>
                            <td className="px-6 py-5 text-right">
                                <Button variant="ghost" size="sm" className="text-success hover:bg-success-light/20">View</Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

        <TableFooter 
            page={page}
            setPage={setPage}
            rpp={rpp}
            setRpp={setRpp}
            total={total}
            s={page * rpp + 1}
            e={Math.min((page + 1) * rpp, filtered.length)}
            count={filtered.length}
            className="bg-white border-t border-divider"
        />
      </Card>
    </div>
  );
}
