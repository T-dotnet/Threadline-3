import React, { useState } from "react";
import { 
  Plus as AddIcon, 
  ChevronRight, 
  Play, 
  SkipBack, 
  Volume2, 
  Maximize, 
  Maximize2, 
  Info, 
  X, 
  Copy, 
  Edit3,
  Search,
  Calendar,
  ArrowLeft as BackArrow,
  Download as DownloadIcon
} from "lucide-react";
import { SimpleDropdown } from "../../components/common/UIElements";
import { EmptyState } from "../../components/shared/EmptyState";
import { useFeatureFlags } from "../../contexts/FeatureToggleContext";

import { MOCK_CLIENT_DATA, MOCK_CLIENTS } from "./mockData";

import { SectionHeader } from "../../components/shared/SectionHeader";
import { StatusBadge } from "../../components/shared/StatusBadge";
import { EntityCard, TabBar } from "./components";

import { Button, Card, Badge, Typography, Input } from "../../components/ui";

export function SessionListWorkspace({
  selectedSession,
  onSessionSelect,
  onBack
}: {
  selectedSession: any;
  onSessionSelect: (session: any) => void;
  onBack: () => void;
}) {
  const { flags, activeClientId } = useFeatureFlags();
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [search, setSearch] = useState("");

  const clientData = activeClientId ? MOCK_CLIENT_DATA[activeClientId] : null;

  const sessions = clientData?.sessions?.map((s, idx) => ({
    id: `#SESSION-${idx + 1}`,
    timestamp: s.date,
    description: s.focus,
    notes: s.notes
  })) || [];

  if (selectedSession) {
    return <SessionDetail session={selectedSession} onBack={onBack} />;
  }

  const filtered = sessions.filter(s => 
       s.description.toLowerCase().includes(search.toLowerCase()) || 
       s.notes?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-16">
      <SectionHeader 
        title="Sessions"
        subtitle="Manage telehealth sessions and generate clinical notes seamlessly."
        actions={<Button variant="brand"><AddIcon size={18} /> New Session</Button>}
        small={true}
      />

      <Card className="overflow-hidden border-divider">
        <div className="p-6 bg-gray-50/30 border-b border-divider flex justify-between items-center gap-4 flex-wrap">
             <SimpleDropdown 
              label="Status"
              value={statusFilter}
              options={["All Status", "Completed", "Scheduled", "Draft"]}
              onChange={setStatusFilter}
              width={200}
            />

             <div className="relative w-full md:w-[320px]">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-disabled" />
                <Input 
                    placeholder="Search sessions..." 
                    className="pl-10"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
             </div>
        </div>
        
        <div className="p-6">
          <div className="flex flex-col gap-5">
            {filtered.length === 0 ? (
              <EmptyState 
                icon={Calendar}
                title="No sessions recorded"
                description="This client hasn't had any recorded sessions yet. Start a new session to begin collecting clinical data."
                actionLabel="New Session"
                onAction={() => console.log('New Session')}
                className="py-16"
              />
            ) : (
              filtered.map((s, i) => (
                <EntityCard
                  key={s.id}
                  title={s.description || 'Session details'}
                  metadata={[
                    { label: "Session ID", value: <span className="lowercase">{s.id}</span> },
                    { label: "Date", value: s.timestamp },
                    ...(s.notes ? [{ label: "Session Summary", value: s.notes }] : [])
                  ]}
                  statusBadge={<StatusBadge status="completed" />}
                  rightAction={<ChevronRight size={24} className="text-text-secondary" />}
                  onClick={() => onSessionSelect(s)}
                >
                </EntityCard>
              ))
            )}
          </div>
          
          <div className="w-1.5 bg-gray-800 rounded my-6" />
        </div>
      </Card>
    </div>
  );
}

function SessionDetail({ session, onBack }: { session: any, onBack: () => void }) {
  const { activeClientId } = useFeatureFlags();
  const clientMeta = activeClientId ? MOCK_CLIENTS.find(c => c.id === activeClientId) : null;
  const [activeTab, setActiveTab] = useState("Context");

  return (
    <div className="pb-16 space-y-6">
      <Card className="overflow-hidden border-divider">
        <div className="p-6 border-b border-divider flex justify-between items-start flex-wrap gap-4">
          <div>
            <button 
              onClick={onBack} 
              className="flex items-center gap-1.5 text-primary text-sm font-semibold hover:underline bg-transparent border-none cursor-pointer p-0 pb-3"
            >
              <BackArrow size={16} /> Back to Sessions
            </button>
            <h1 className="text-2xl font-serif font-medium m-0 mb-1">
              {session.description || 'Session Details'}
            </h1>
            <p className="text-xs font-mono tracking-widest text-text-secondary m-0 uppercase">
              {session.id} • {session.timestamp}
            </p>
            <div className="flex gap-2 mt-3 items-center">
              <StatusBadge status="completed" />
              <div className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded font-bold text-[10px] uppercase tracking-wider">
                1 Alert
              </div>
            </div>
          </div>
          <Button variant="brand" className="shrink-0">
            <DownloadIcon size={18} /> Download Session Info
          </Button>
        </div>

        <div className="p-6">
          <div className="bg-gray-50 border border-gray-100 rounded-xl flex flex-wrap mb-8 divide-x divide-gray-200">
            {[
              { label: "Client Name", value: clientMeta?.name || "Maria Santos" },
              { label: "Session Date", value: session.timestamp },
              { label: "Date of Birth", value: "17 Dec 2001 (24y)" },
              { label: "Clinician", value: "Dr. Marcus Thorne" },
              { label: "Duration", value: "45 minutes" },
            ].map(({ label, value }) => (
              <div key={label} className="p-4 md:px-6 md:py-4 flex-1 min-w-[160px]">
                <div className="text-[10px] font-bold tracking-widest text-text-disabled uppercase mb-1">{label}</div>
                <div className="text-base text-text-primary font-normal">{value}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="flex flex-col gap-5">
              <div className="bg-gray-300 rounded-xl overflow-hidden relative aspect-video">
                <div className="absolute top-0 inset-x-0 p-3 bg-black/10 flex justify-between items-center text-white z-10">
                  <span className="text-sm font-medium">{clientMeta?.name || "Client"} #{clientMeta?.id || ""}</span>
                  <Info size={16} className="opacity-80" />
                </div>

                <div className="w-full h-full flex gap-1">
                   <div className="flex-1 bg-gray-500 relative overflow-hidden">
                      <img 
                         src="https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=600&auto=format&fit=crop" 
                         alt="Clinician" 
                         className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-2 left-2 bg-black/50 text-white text-[10px] px-1.5 py-0.5 rounded">Play Name</div>
                   </div>
                   <div className="flex-1 bg-gray-600 relative overflow-hidden">
                      <img 
                         src="https://images.unsplash.com/photo-1543132220-3ce99c5ae93c?q=80&w=600&auto=format&fit=crop" 
                         alt="Patient" 
                         className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-2 left-2 bg-black/50 text-white text-[10px] px-1.5 py-0.5 rounded">Display Name</div>
                   </div>
                </div>

                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                   <div className="w-16 h-12 bg-black/70 rounded-xl flex items-center justify-center text-white pointer-events-auto cursor-pointer hover:bg-black/80 transition">
                      <Play size={24} fill="white" />
                   </div>
                </div>

                <div className="absolute bottom-0 inset-x-0 bg-black/40 px-4 py-2 text-white">
                  <div className="h-1 bg-white/30 rounded-full mb-2 relative cursor-pointer">
                     <div className="absolute inset-y-0 left-0 w-[35%] bg-primary rounded-full" />
                     <div className="absolute top-1/2 left-[35%] w-3 h-3 bg-primary rounded-full -translate-x-1/2 -translate-y-1/2" />
                  </div>
                  <div className="flex items-center justify-between">
                     <div className="flex items-center gap-4">
                        <Play size={18} fill="white" className="cursor-pointer" />
                        <SkipBack size={18} className="cursor-pointer" />
                        <Volume2 size={18} className="cursor-pointer" />
                        <span className="text-xs">5:07 / 15:28</span>
                     </div>
                     <div className="flex items-center gap-4">
                        <span className="text-[11px] font-bold border border-white px-1 py-px rounded">HD</span>
                        <Maximize size={18} className="cursor-pointer" />
                     </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-divider rounded-xl flex-1 flex flex-col min-h-[300px]">
                <div className="px-6 pt-3 border-b border-divider">
                  <TabBar 
                    tabs={["Transcript", "Context"]} 
                    active={activeTab} 
                    onSelect={setActiveTab} 
                  />
                </div>

                <div className="p-6 flex-1">
                  <Typography variant="h3" className="text-lg mb-1">Context</Typography>
                  <Typography variant="body-sm" className="text-text-secondary mb-6">Clinician observations and context</Typography>
                  
                  <div className="text-[15px] text-text-primary leading-relaxed">
                     When clinicians conduct tests, they meticulously document the results to ensure accuracy and clarity. This process involves typing detailed observations, measurements, and any relevant notes that may assist in diagnosis and treatment planning. It's essential for maintaining a comprehensive record that can be referenced in future consultations.
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-divider flex justify-end gap-3">
                   <Button variant="outline" size="sm" className="gap-2"><Copy size={14} /> Copy</Button>
                   <Button variant="outline" size="sm" className="gap-2"><Edit3 size={14} /> Edit</Button>
                </div>
              </div>
            </div>

            <div className="border border-divider rounded-xl bg-white p-6 flex flex-col gap-6">
              <div className="flex justify-between items-start mb-2">
                <div>
                   <Button variant="outline" size="sm" className="gap-2 mb-6">
                      <Maximize2 size={14} /> Go To Full Screen
                   </Button>
                   <div>
                      <Typography variant="h2" className="text-2xl m-0">Notes</Typography>
                      <Typography variant="body-sm" className="text-text-secondary m-0">Clinical notes and documentation for this session</Typography>
                   </div>
                </div>
                <Button variant="brand"><AddIcon size={18} /> Create Note</Button>
              </div>

              <div className="border-b border-divider pb-4 flex gap-3 flex-wrap">
                 <div className="bg-primary text-white px-4 py-1.5 rounded-full flex items-center gap-2 text-sm cursor-pointer transition hover:opacity-90">
                    Referral Note <X size={14} />
                 </div>
                 <div className="border border-divider text-text-primary px-4 py-1.5 rounded-full flex items-center gap-2 text-sm cursor-pointer transition hover:bg-gray-50">
                    Progress note <X size={14} />
                 </div>
                 <div className="border border-divider text-text-primary px-4 py-1.5 rounded-full flex items-center gap-2 text-sm cursor-pointer transition hover:bg-gray-50">
                    Risk Assessment <X size={14} />
                 </div>
              </div>

              <div className="border border-divider rounded-lg flex-1 p-6 relative overflow-y-auto">
                 <Typography variant="h3" className="text-base mb-4">Referral Note</Typography>
                 
                 <div className="flex flex-col gap-3 text-sm text-text-primary leading-relaxed">
                    <p><strong>Patient Name:</strong> Maria Santos</p>
                    <p><strong>Date:</strong> January 15, 2025</p>
                    
                    <div className="mt-2">
                       <p><strong>Reason For Referral:</strong></p>
                       <p className="opacity-80">The Patient Is Being Referred For Further Evaluation Due To Persistent Lower Back Pain That Has Not Improved With Initial Management.</p>
                    </div>

                    <div className="mt-2">
                       <p><strong>Summary:</strong></p>
                       <p className="opacity-80">Maria Reports Ongoing Pain For 3 Weeks, Rated 6/10. No Red Flags Noted. Basic Assessment Completed, And Initial Interventions Provided. Further Assessment By A Specialist Is Recommended.</p>
                    </div>

                    <div className="mt-2">
                       <p><strong>Referred To:</strong></p>
                       <p className="opacity-80">Dr. John Reyes – Orthopedic Specialist</p>
                    </div>

                    <div className="mt-2">
                       <p><strong>Referred By:</strong></p>
                       <p className="opacity-80">Nurse Practitioner Anna Dela Cruz</p>
                    </div>
                 </div>

                 <div className="absolute top-2 bottom-2 right-2 w-1 bg-black/40 rounded-full" />
              </div>

              <div className="flex justify-end gap-3 mt-2">
                 <Button variant="outline" className="px-8">Reset</Button>
                 <Button variant="brand" className="px-8">Save</Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
