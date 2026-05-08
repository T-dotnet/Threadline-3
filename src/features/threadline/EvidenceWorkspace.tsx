/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from "react";
import { 
  ArrowLeft, 
  RotateCcw, 
  AlertTriangle, 
  AlertCircle, 
  Edit3, 
  ExternalLink, 
  ThumbsUp, 
  ThumbsDown, 
  MessageSquare, 
  Info,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Clock,
  FileText
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// UI Components
import { 
  Button, 
  Badge, 
  Card, 
  Typography, 
  Input, 
  Modal 
} from "../../components/ui";
import { StatusBadge } from "../../components/shared/StatusBadge";
import { ConfidenceBadge, mapScoreToConfidence } from "../../components/shared/ConfidenceBadge";
import { SectionHeader } from "../../components/shared/SectionHeader";
import { WorkspaceContainer } from "../../components/layout/WorkspaceContainer";
import { cn } from "../../lib/utils";

// Context & Domain
import { useFeatureFlags } from "../../contexts/FeatureToggleContext";
import { useWorkspaceAlerts } from "../../contexts/WorkspaceAlertsContext";
import { MOCK_EVIDENCE_ITEMS } from "./mockData";
import { FEATURE_CONFIDENCE_THRESHOLD as CONFIDENCE_THRESHOLD } from "./constants";

// Sub-components
import { AssessmentGate } from "./AssessmentGate";
import { ReviewItem } from "./ReviewItem";
import { ModifyModal, SkipNextStepModal } from "./Modals";

export function EvidenceWorkspace({ 
  onViewProfile, 
  onNavigateToAssessments,
  onNavigateToDocuments 
}: { 
  onViewProfile?: () => void, 
  onNavigateToAssessments?: () => void,
  onNavigateToDocuments?: () => void
}) {
  const { flags } = useFeatureFlags();
  const { setAcceptedMappings } = useWorkspaceAlerts();

  const [items, setItems] = useState(MOCK_EVIDENCE_ITEMS);
  const [activeItemLabel, setActiveItemLabel] = useState("Journal Entry");
  const [isModifyOpen, setIsModifyOpen] = useState(false);
  const [isSkipOpen, setIsSkipOpen] = useState(false);
  const [deferredItems, setDeferredItems] = useState<string[]>([]);
  const [acceptedItems, setAcceptedItems] = useState<string[]>([]);
  const [rejectedItems, setRejectedItems] = useState<Record<string, string>>({});
  const [isRejecting, setIsRejecting] = useState(false);
  
  const [activeAction, setActiveAction] = useState<'accept' | 'reject' | 'modify' | 'defer' | null>(null);
  const [rationale, setRationale] = useState("");
  const rationaleRef = useRef<HTMLTextAreaElement>(null);

  const currentItem = items.find(i => i.label === activeItemLabel) || items[0];
  const isCriteria = currentItem.type === 'criteria';
  const isNextStep = currentItem.type === 'nextstep';
  const itemConfidence = parseFloat(currentItem.score);
  const hasConflict = flags.FEATURE_WORKSPACE_STATUS_BAR && currentItem.hasConflict;

  const requiresRationale = (action: 'accept' | 'reject' | 'modify' | 'defer') => {
    if (action === 'reject') return true;
    return false;
  };

  const handleActionClick = (action: 'accept' | 'reject' | 'modify' | 'defer') => {
    if (requiresRationale(action)) {
      setActiveAction(action);
      setRationale("");
      setTimeout(() => rationaleRef.current?.focus(), 50);
    } else {
      if (action === 'accept') handleAccept();
      if (action === 'modify') setIsModifyOpen(true);
      if (action === 'defer') handleDefer();
    }
  };

  const commitAction = () => {
    if (activeAction === 'accept') handleAccept();
    else if (activeAction === 'reject') {
        setRejectedItems({ ...rejectedItems, [activeItemLabel]: rationale });
        setIsRejecting(false);
        autoAdvance();
    } else if (activeAction === 'defer') handleDefer();
    
    setActiveAction(null);
    setRationale("");
  };

  const autoAdvance = () => {
    setTimeout(() => {
      setItems(prev => {
        const currentIndex = prev.findIndex(i => i.label === activeItemLabel);
        const nextItem = prev.slice(currentIndex + 1).find(i => !acceptedItems.includes(i.label) && !rejectedItems[i.label] && !deferredItems.includes(i.label)) || prev[currentIndex + 1] || prev[currentIndex - 1] || null;
        if (nextItem) setActiveItemLabel(nextItem.label);
        return prev;
      });
    }, 1500);
  };

  const handleDefer = () => {
    if (!deferredItems.includes(activeItemLabel)) {
        setDeferredItems([...deferredItems, activeItemLabel]);
        autoAdvance();
    }
  };

  const handleRestore = (label: string) => {
    setDeferredItems(deferredItems.filter(l => l !== label));
    setActiveItemLabel(label);
  };

  const handleUndoAccept = () => {
    setAcceptedItems(prev => prev.filter(l => l !== activeItemLabel));
    setAcceptedMappings((prev: any[]) => prev.filter(m => m.id !== activeItemLabel));
  };

  const handleUndoReject = () => {
    setRejectedItems(prev => {
       const copy = { ...prev };
       delete copy[activeItemLabel];
       return copy;
    });
  };

  const handleAccept = () => {
    if (!acceptedItems.includes(activeItemLabel)) {
      setAcceptedItems(prev => [...prev, activeItemLabel]);
    }
    
    setAcceptedMappings((prev: any[]) => {
      if (prev.find(m => m.id === activeItemLabel)) return prev;
      return [...prev, { id: activeItemLabel, label: activeItemLabel, confidence: itemConfidence || 0 }];
    });

    autoAdvance();
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-gray-50/50">
      <div className="p-6 border-b border-divider">
        <Typography variant="h3">Review Queue</Typography>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {(['evidence', 'criteria', 'nextstep'] as const).map(type => {
          const typeItems = items.filter(i => i.type === type && !deferredItems.includes(i.label));
          return (
          <div key={type}>
            <div className="px-6 py-3 bg-gray-100/50 border-y border-divider">
              <Typography variant="label-micro" className="text-text-disabled uppercase">
                {type === 'nextstep' ? 'Next Steps' : type} ({typeItems.length})
              </Typography>
            </div>
            {typeItems.map(item => (
              <ReviewItem 
                key={item.label}
                label={item.label} 
                score={item.score} 
                type={item.type}
                active={activeItemLabel === item.label} 
                deferred={false} 
                accepted={acceptedItems.includes(item.label)}
                rejected={!!rejectedItems[item.label]}
                hasConflict={item.hasConflict}
                onClick={() => setActiveItemLabel(item.label)} 
              />
            ))}
          </div>
        )})}

        {deferredItems.length > 0 && (
          <div>
            <div className="px-6 py-3 bg-gray-100/50 border-y border-divider">
              <Typography variant="label-micro" className="text-text-disabled uppercase">
                Deferred ({deferredItems.length})
              </Typography>
            </div>
            {deferredItems.map(label => {
              const item = items.find(i => i.label === label);
              if (!item) return null;
              return (
                <ReviewItem 
                  key={item.label}
                  label={item.label} 
                  score={item.score} 
                  type={item.type}
                  active={activeItemLabel === item.label} 
                  deferred={true} 
                  accepted={acceptedItems.includes(item.label)}
                  rejected={!!rejectedItems[item.label]}
                  hasConflict={item.hasConflict}
                  onClick={() => setActiveItemLabel(item.label)} 
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );

  const mainContent = (
    <div className="flex flex-col h-full bg-workspace-bg overflow-hidden relative">
      <ModifyModal isOpen={isModifyOpen} onClose={() => setIsModifyOpen(false)} item={currentItem} />
      <SkipNextStepModal isOpen={isSkipOpen} onClose={() => setIsSkipOpen(false)} item={currentItem} onConfirm={handleAccept} />

      {/* Stepper */}
      <div className="px-8 py-5 border-b border-divider bg-white flex justify-between items-center shrink-0">
        <div className="flex items-center gap-8">
            <Step label="Evidence" num={1} active={currentItem.type === 'evidence'} />
            <div className="w-10 h-px bg-divider" />
            <Step label="Criteria" num={2} active={currentItem.type === 'criteria'} />
            <div className="w-10 h-px bg-divider" />
            <Step label="Next Steps" num={3} active={currentItem.type === 'nextstep'} />
        </div>
        
        <div className="flex items-center gap-4">
            <Typography variant="body-sm" className="text-text-disabled font-bold mr-2">
              {items.findIndex(i => i.label === activeItemLabel) + 1} / {items.length}
            </Typography>
            <div className="flex gap-2">
                <Button 
                    variant="outline" 
                    size="xs" 
                    onClick={() => {
                        const idx = items.findIndex(i => i.label === activeItemLabel);
                        if (idx > 0) setActiveItemLabel(items[idx - 1].label);
                    }}
                    disabled={items.findIndex(i => i.label === activeItemLabel) === 0}
                >
                    <ChevronLeft size={16} />
                </Button>
                <Button 
                    variant="outline" 
                    size="xs"
                    onClick={() => {
                        const idx = items.findIndex(i => i.label === activeItemLabel);
                        if (idx < items.length - 1) setActiveItemLabel(items[idx + 1].label);
                    }}
                    disabled={items.findIndex(i => i.label === activeItemLabel) === items.length - 1}
                >
                    <ChevronRight size={16} />
                </Button>
            </div>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-8 space-y-8">
        <AnimatePresence mode="wait">
            <motion.div
                key={activeItemLabel}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="space-y-8"
            >
                <div className="flex justify-between items-start">
                    <div className="space-y-1">
                        <Typography variant="label-micro" className="text-text-disabled uppercase tracking-widest">{currentItem.type} name</Typography>
                        <Typography variant="h2">{activeItemLabel}</Typography>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                        <ConfidenceBadge 
                            confidence={mapScoreToConfidence(itemConfidence)} 
                            className="h-auto py-0.5"
                        />
                        <div className="flex items-center gap-2 mt-1">
                             <Typography variant="label-micro" className="text-text-disabled uppercase font-medium">Relevance Score</Typography>
                             <Typography variant="body-sm" className="text-primary font-black">
                                {isNaN(itemConfidence) ? currentItem.score : `${Math.round(itemConfidence * 100)}%`}
                             </Typography>
                        </div>
                    </div>
                </div>

                {/* Evidence Content */}
                <Card className="p-8 space-y-8">
                    {isNextStep ? (
                        <div className="space-y-8">
                            <div className="space-y-2">
                                <Typography variant="label-micro">Suggested clinical focus</Typography>
                                <div className="p-4 bg-gray-50 rounded-xl border border-divider text-lg italic text-text-primary">
                                    "{currentItem.label}"
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <Typography variant="label-micro">Expected impact</Typography>
                                    <Badge variant="brand" className="px-4 py-1">{ (currentItem as any).impact || "High information gain" }</Badge>
                                </div>
                                <div className="space-y-2">
                                    <Typography variant="label-micro">Rationale</Typography>
                                    <Typography variant="body-sm" className="text-text-secondary">Resolves ambiguity for this specific topic.</Typography>
                                </div>
                            </div>
                        </div>
                    ) : isCriteria ? (
                        <div className="space-y-10">
                            <div className="space-y-4">
                                <Typography variant="label-micro">Diagnostic Criterion Evaluated</Typography>
                                <div className="p-6 bg-white border border-divider rounded-xl shadow-sm space-y-4 border-l-4 border-l-brand relative overflow-hidden">
                                     <div className="absolute top-0 right-0 p-2 opacity-10">
                                        <CheckCircle2 size={48} />
                                     </div>
                                     <Typography variant="body" className="italic text-lg leading-relaxed">
                                        "{currentItem.label}"
                                     </Typography>
                                     <div className="flex items-center justify-between pt-4 border-t border-divider">
                                        <div className="flex items-center gap-2">
                                            <Typography variant="body-sm" className="font-bold">Automated Criteria Mapping</Typography>
                                        </div>
                                     </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-10">
                            <div className="space-y-4">
                                <Typography variant="label-micro">Extracted Signal & Source</Typography>
                                <div className="p-6 bg-white border border-divider rounded-xl shadow-sm space-y-4 border-l-4 border-l-primary relative overflow-hidden">
                                     <div className="absolute top-0 right-0 p-2 opacity-10">
                                        <FileText size={48} />
                                     </div>
                                     <Typography variant="body" className="italic text-lg leading-relaxed">
                                        "{currentItem.label === "Journal Entry" ? "I felt very anxious today when I had to speak in the meeting..." : "I mostly just go to work and come home."}"
                                     </Typography>
                                     <div className="flex items-center justify-between pt-4 border-t border-divider">
                                        <div className="flex items-center gap-2">
                                            <Typography variant="body-sm" className="font-bold">Social anxiety symptoms</Typography>
                                            <Info size={14} className="text-text-disabled" />
                                        </div>
                                        <Button variant="ghost" size="xs" className="text-primary hover:underline" onClick={onNavigateToDocuments}>
                                            <ExternalLink size={14} /> View Transcript
                                        </Button>
                                     </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <Typography variant="label-micro">Mapping to Diagnostic Framework</Typography>
                                <div className="flex gap-3">
                                    <Badge variant="info" className="px-4 py-1.5 h-auto text-sm">Reduced activity</Badge>
                                    <Badge variant="info" className="px-4 py-1.5 h-auto text-sm">Social withdrawal</Badge>
                                </div>
                            </div>
                        </div>
                    )}
                </Card>

                {/* Inline Rationale Flow */}
                <AnimatePresence>
                    {activeAction && (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-primary/5 border-2 border-primary/20 p-8 rounded-2xl space-y-6"
                        >
                            <div className="flex items-center gap-3">
                                <div className={cn(
                                    "p-2 rounded-full",
                                    activeAction === 'accept' ? 'bg-success/20 text-success' : 'bg-error/20 text-error'
                                )}>
                                    {activeAction === 'accept' ? <ThumbsUp size={20} /> : <ThumbsDown size={20} />}
                                </div>
                                <Typography variant="h3">Clinical Rationale for {activeAction.charAt(0).toUpperCase() + activeAction.slice(1)}</Typography>
                            </div>
                            
                            <div className="space-y-4">
                                <textarea 
                                    ref={rationaleRef}
                                    value={rationale}
                                    onChange={(e) => setRationale(e.target.value)}
                                    placeholder="Provide justification for this mapping decision..."
                                    className="w-full bg-white border border-divider rounded-xl p-4 min-h-[120px] focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                />
                                <div className="flex justify-end gap-3">
                                    <Button variant="ghost" onClick={() => setActiveAction(null)}>Cancel</Button>
                                    <Button variant="brand" onClick={commitAction} disabled={!rationale.trim()}>
                                        Commit {activeAction}
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer Actions */}
      <div className="p-8 border-t border-divider bg-gray-50/50 flex flex-wrap gap-4 shrink-0">
        {acceptedItems.includes(activeItemLabel) ? (
            <div className="w-full bg-success-light/30 border border-success/10 p-4 rounded-xl flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                    <CheckCircle2 className="text-success" size={20} />
                    <Typography variant="body-sm" className="text-success-dark font-bold">
                        Mapping accepted successfully.
                    </Typography>
                </div>
                <Button variant="ghost" size="xs" onClick={handleUndoAccept} className="text-success-dark hover:bg-success/10 border border-success/20">Undo Accept</Button>
            </div>
        ) : rejectedItems[activeItemLabel] ? (
            <div className="w-full bg-error-light/30 border border-error/10 p-4 rounded-xl flex items-start justify-between gap-3">
                <div className="space-y-2">
                    <div className="flex items-center gap-3">
                        <XCircle className="text-error" size={20} />
                        <Typography variant="body-sm" className="text-error-dark font-bold">Evidence rejected</Typography>
                    </div>
                    <Typography variant="body-sm" className="text-error-dark/80 pl-8">Reason: {rejectedItems[activeItemLabel]}</Typography>
                </div>
                <Button variant="ghost" size="xs" onClick={handleUndoReject} className="text-error-dark hover:bg-error/10 border border-error/20">Undo Reject</Button>
            </div>
        ) : deferredItems.includes(activeItemLabel) ? (
            <div className="w-full bg-orange-50 border border-orange-500/10 p-4 rounded-xl flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                    <Clock className="text-orange-600" size={20} />
                    <Typography variant="body-sm" className="text-orange-700 font-bold">Evidence deferred</Typography>
                </div>
                <Button variant="ghost" size="xs" onClick={() => handleRestore(activeItemLabel)} className="text-orange-700 hover:bg-orange-100 border border-orange-200">Undo Defer</Button>
            </div>
        ) : (
            <>
                <Button 
                    variant="outline" 
                    className="flex-1 min-w-[120px] py-6 text-base font-bold border-success text-success-dark hover:bg-success-light/20"
                    disabled={activeAction !== null}
                    onClick={() => handleActionClick('accept')}
                >
                    <ThumbsUp size={20} /> Accept
                </Button>
                <Button 
                    variant="outline" 
                    className="flex-1 min-w-[120px] py-6 text-base font-bold border-error text-error-dark hover:bg-error-light/20"
                    disabled={activeAction !== null}
                    onClick={() => handleActionClick('reject')}
                >
                    <ThumbsDown size={20} /> Reject
                </Button>

                <Button 
                    variant="outline" 
                    className="flex-1 min-w-[120px] py-6 text-base font-bold border-brand text-primary hover:bg-primary-light/20"
                    disabled={activeAction !== null}
                    onClick={() => handleActionClick('modify')}
                >
                    <Edit3 size={20} /> Modify
                </Button>
                <Button 
                    variant="outline" 
                    className="flex-1 min-w-[120px] py-6 text-base font-bold border-orange-400 text-orange-600 hover:bg-orange-50"
                    disabled={activeAction !== null}
                    onClick={() => handleActionClick('defer')}
                >
                    <Clock size={20} /> Defer
                </Button>
            </>
        )}
      </div>
    </div>
  );

  return (
    <AssessmentGate onNavigateToAssessments={onNavigateToAssessments || (() => {})}>
      <div className="space-y-6">
        <SectionHeader 
          title="Evidence Workspace"
          subtitle="Review extracted evidence, assess diagnostic criteria, and identify next steps"
          small
        />
        <WorkspaceContainer
          sidebarWidth={320}
          sidebarContent={sidebarContent}
          mainContent={mainContent}
          height="800px"
        />
      </div>
    </AssessmentGate>
  );
}

function Step({ label, num, active }: { label: string, num: number, active: boolean }) {
    return (
        <div className="flex items-center gap-3">
            <div className={cn(
                "w-7 h-7 rounded-full flex items-center justify-center text-xs font-black transition-colors shadow-sm",
                active ? "bg-primary text-white scale-110" : "bg-gray-100 text-text-disabled"
            )}>
                {num}
            </div>
            <Typography variant="body-sm" className={cn("font-bold", active ? "text-primary" : "text-text-disabled")}>
                {label}
            </Typography>
        </div>
    );
}

