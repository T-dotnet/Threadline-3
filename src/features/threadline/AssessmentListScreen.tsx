/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Plus, 
  ArrowLeft, 
  Search, 
  ChevronRight, 
  Layout,
  FileText,
  Activity,
  User,
  Layers,
  BarChart3,
  AlertTriangle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// UI Components
import { 
  Button, 
  Badge, 
  Card, 
  Typography, 
  Input, 
  TableFooter 
} from "../../components/ui";
import { StatusBadge } from "../../components/shared/StatusBadge";
import { EmptyState } from "../../components/shared/EmptyState";
import { SectionHeader } from "../../components/shared/SectionHeader";
import { cn } from "../../lib/utils";

// Domain & Context
import { MOCK_ASSESSMENTS, MOCK_CLIENT_DATA, MOCK_CLIENTS } from "./mockData";
import { deriveClientStatus } from "./ClientListScreen";
import { useFeatureFlags } from "../../contexts/FeatureToggleContext";
import { WorkspaceAlertsProvider, useWorkspaceAlerts } from "../../contexts/WorkspaceAlertsContext";

// Modals & Panels
import { ConflictResolutionModal } from "./modals/ConflictResolutionModal";
import { AssessmentCard } from "./AssessmentCard";
import { AssessmentCompareSidebar } from "./AssessmentCompareSidebar";
import { ClinicalNotesSidebar } from "./ClinicalNotesSidebar";
import { WorkspaceHeader } from "../../components/layout/WorkspaceHeader";
import { WorkspaceStatusBar } from "./WorkspaceStatusBar";

// Workspaces
import { EvidenceWorkspace } from "./EvidenceWorkspace";
import { ReportWorkspace } from "./ReportWorkspace";
import { SessionListWorkspace } from "./SessionListWorkspace";
import { ProfileWorkspace } from "./ProfileWorkspace";
import { AnalysisWorkspace } from "./AnalysisWorkspace";
import { DocumentsWorkspace } from "./DocumentsWorkspace";
import { AssessmentResultScreen } from "./AssessmentResultScreen";

function AssessmentListScreenContent({ clientId, onBack }: { clientId: string, onBack: () => void }) {
  const { flags, setActiveAssessmentId, useGroupedTabs, setActiveClientId } = useFeatureFlags();
  const { conflicts, missingDocuments, lowConfidenceMappings } = useWorkspaceAlerts();
  
  const [activeTab, setActiveTab] = useState("Profile");
  const [selectedAssessmentIdLocal, setSelectedAssessmentIdLocal] = useState<string | null>(null);
  const [selectedSessionLocal, setSelectedSessionLocal] = useState<any | null>(null);
  const [search, setSearch] = useState("");
  const [isConflictModalOpen, setIsConflictModalOpen] = useState(false);
  const [hasSkippedConflicts, setHasSkippedConflicts] = useState(false);

  React.useEffect(() => {
    setActiveClientId(clientId);
    if (clientId === "125566") setActiveTab("Evidence");
    else if (clientId === "125570") setActiveTab("Analysis");
    else setActiveTab("Profile");
    setSelectedAssessmentIdLocal(null);
  }, [clientId, setActiveClientId]);

  const clientData = (MOCK_CLIENT_DATA as any)[clientId];
  const clientMeta = MOCK_CLIENTS.find(c => c.id === clientId);
  const status = clientMeta ? deriveClientStatus(clientMeta) : "idle";

  // Lockdown Logic
  const sessionsComplete = (clientData?.sessions?.length || 0) >= 3;
  const assessmentsComplete = (clientData?.assessments?.length || 0) > 0 && clientData?.assessments?.every((a: any) => a.status.toLowerCase() === 'completed');
  const docsComplete = (clientData?.missingDocuments?.length || 0) === 0 && (clientMeta?.missingDocs?.length || 0) === 0;
  
  const isEvidenceLocked = !sessionsComplete || !assessmentsComplete || !docsComplete;
  const isAnalysisLocked = isEvidenceLocked || conflicts.length > 0;

  const handleTabSelect = (tab: string) => {
    if (tab === "Analysis" && flags.FEATURE_CONFLICT_RESOLUTION_GATE && conflicts.length > 0 && !hasSkippedConflicts) {
      setIsConflictModalOpen(true);
      return;
    }
    setActiveTab(tab);
  };

  const navGroups = [
    { label: "Core", tabs: ["Profile", "Sessions", "Assessments", "Documents"] },
    { label: "Refinement", tabs: ["Evidence"] },
    { label: "Insights", tabs: ["Analysis", "Report"] }
  ];

  const renderTab = (tab: string) => {
    const isActive = activeTab === tab;
    const badgeCount = tab === "Evidence" ? conflicts.length : tab === "Documents" ? missingDocuments.length : 0;
    
    let isLocked = false;
    if (tab === "Evidence" && isEvidenceLocked) isLocked = true;
    if ((tab === "Analysis" || tab === "Report") && isAnalysisLocked) isLocked = true;

    return (
      <button 
        key={tab}
        onClick={() => !isLocked && handleTabSelect(tab)} 
        disabled={isLocked}
        className={cn(
          "flex items-center gap-2 px-6 py-4 text-sm font-semibold transition-all relative border-b-2",
          isActive ? "text-primary border-primary" : "text-text-secondary border-transparent hover:text-primary hover:bg-gray-50",
          isLocked && "opacity-40 cursor-not-allowed hover:bg-transparent"
        )}
      >
        {tab}
        {badgeCount > 0 && !isLocked && (
          <span className={cn(
            "flex items-center justify-center min-w-[18px] h-4.5 px-1.5 rounded-full text-[10px] font-bold",
            isActive ? "bg-primary text-white" : "bg-gray-200 text-text-secondary"
          )}>
            {badgeCount}
          </span>
        )}
      </button>
    );
  };

  const assessments = clientData?.assessments || MOCK_ASSESSMENTS;
  const filtered = assessments.filter((a: any) => a.title.toLowerCase().includes(search.toLowerCase()));

  const handleViewResult = (id?: string) => {
    if (id) {
      setActiveAssessmentId(id);
      setSelectedAssessmentIdLocal(id);
    }
  };

  const hideNavigation = !!selectedAssessmentIdLocal || !!selectedSessionLocal;

  return (
    <div className="bg-workspace-bg min-h-screen">
      <ConflictResolutionModal 
        isOpen={isConflictModalOpen} 
        conflicts={conflicts} 
        onResolve={() => {
          setIsConflictModalOpen(false);
          setActiveTab("Evidence");
        }} 
        onSkip={() => {
          setIsConflictModalOpen(false);
          setHasSkippedConflicts(true);
          setActiveTab("Analysis");
        }}
      />
      
      {!hideNavigation && (
        <WorkspaceHeader 
          title={clientMeta?.name || "Client"}
          subtitle={`#${clientMeta?.id || ""}`}
          status={status}
          onBack={onBack}
          alerts={
            <>
              {conflicts.length > 0 && (
                <div className="px-[8px] py-[2px] rounded border border-red-500 text-red-500 text-[14px] font-bold uppercase whitespace-nowrap flex items-center gap-1.5">
                  <AlertTriangle size={14} />
                  {conflicts.length} Conflict{conflicts.length !== 1 ? 's' : ''}
                </div>
              )}
              {missingDocuments.length > 0 && (
                <div className="px-[8px] py-[2px] rounded border border-blue-500 text-blue-500 text-[14px] font-bold uppercase whitespace-nowrap flex items-center gap-1.5">
                  <FileText size={14} />
                  {missingDocuments.length} Missing Doc{missingDocuments.length !== 1 ? 's' : ''}
                </div>
              )}
            </>
          }
        />
      )}

      <div className="px-6 md:px-[60px] py-8">
        {!hideNavigation && (
          <div className="mb-12 space-y-6">
            {!flags.FEATURE_COMPACT_HUD && (
              <WorkspaceStatusBar onNavigate={handleTabSelect} />
            )}

            <div className="flex border-b border-divider overflow-x-auto no-scrollbar">
              {useGroupedTabs ? (
                <div className="flex items-center">
                  {navGroups.map((group, idx) => (
                    <React.Fragment key={group.label}>
                      <div className="flex items-center">
                        {group.tabs.map(renderTab)}
                      </div>
                      {idx < navGroups.length - 1 && (
                        <div className="px-2 text-text-disabled">
                          <ChevronRight size={18} />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              ) : (
                <div className="flex">
                  {[...navGroups[0].tabs, ...navGroups[1].tabs, ...navGroups[2].tabs].map(renderTab)}
                </div>
              )}
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab + (selectedAssessmentIdLocal || '') + (selectedSessionLocal?.id || '')}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
          >
            {activeTab === "Profile" && <ProfileWorkspace />}
            {activeTab === "Analysis" && (
              <AnalysisWorkspace 
                onViewProfile={() => setActiveTab("Profile")} 
                onNavigateToAssessments={() => setActiveTab("Assessments")} 
                onNavigateToTab={setActiveTab}
              />
            )}
            {activeTab === "Evidence" && (
              <EvidenceWorkspace 
                onViewProfile={() => setActiveTab("Profile")} 
                onNavigateToAssessments={() => setActiveTab("Assessments")} 
                onNavigateToDocuments={() => setActiveTab("Documents")}
              />
            )}
            {activeTab === "Documents" && <DocumentsWorkspace />}
            {activeTab === "Report" && <ReportWorkspace onNavigateToAssessments={() => setActiveTab("Assessments")} />}
            {activeTab === "Sessions" && (
              <SessionListWorkspace 
                selectedSession={selectedSessionLocal}
                onSessionSelect={setSelectedSessionLocal}
                onBack={() => setSelectedSessionLocal(null)}
              />
            )}
            {activeTab === "Assessments" && (
              selectedAssessmentIdLocal ? (
                <AssessmentResultScreen 
                  clientId={clientId} 
                  onBack={() => setSelectedAssessmentIdLocal(null)} 
                />
              ) : (
                <div className="space-y-6">
                  <SectionHeader 
                    title="Assessments"
                    subtitle="Quick insights into client performance through tailored assessments."
                    actions={
                      <Button variant="brand">
                        <Plus size={18} /> 
                        Start New Assessment
                      </Button>
                    }
                    small
                  />
                  <Card className="p-0 border-divider overflow-hidden">
                    <div className="p-6 border-b border-divider bg-gray-50/30 flex justify-end">
                      <div className="relative w-full sm:w-[320px]">
                        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" />
                        <Input
                          value={search}
                          onChange={e => setSearch(e.target.value)}
                          placeholder="Search Assessment"
                          className="pl-10"
                        />
                      </div>
                    </div>

                    <div className="p-6 space-y-6">
                      {filtered.length === 0 ? (
                        <EmptyState 
                          icon={Search}
                          title="No assessments found"
                          description="Try adjusting your search or start a new assessment session."
                          actionLabel="Start New Assessment"
                          onAction={() => console.log('Start new assessment')}
                        />
                      ) : (
                        <div className="grid grid-cols-1 gap-6">
                          {filtered.map((a, i) => (
                            <AssessmentCard 
                              key={i} 
                              title={a.title} 
                              subtitle={a.subtitle} 
                              status={a.status} 
                              onViewResult={() => handleViewResult(String(i))} 
                              date={(a as any).date} 
                              description={(a as any).description} 
                              notes={(a as any).notes}
                              overallImpression={a.overallImpression}
                              score={a.score}
                              percentile={a.percentile}
                              descriptor={a.descriptor}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </Card>
                </div>
              )
            )}
          </motion.div>
        </AnimatePresence>
        
        <AssessmentCompareSidebar />
        <ClinicalNotesSidebar />
      </div>
    </div>
  );
}

export function AssessmentListScreen(props: { clientId: string, onBack: () => void }) {
  return (
    <WorkspaceAlertsProvider>
      <AssessmentListScreenContent {...props} />
    </WorkspaceAlertsProvider>
  );
}
