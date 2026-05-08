/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { 
  Plus, 
  Search, 
  Check, 
  AlertTriangle, 
  Info, 
  X,
  FileText,
  Activity,
  User,
  MoreVertical
} from "lucide-react";

// UI Components
import { 
  Button, 
  Badge, 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent, 
  Typography, 
  Input, 
  Select, 
  Modal 
} from "../ui";

// Shared Components
import { StatusBadge } from "../shared/StatusBadge";
import { ConfidenceBadge } from "../shared/ConfidenceBadge";
import { EmptyState } from "../shared/EmptyState";

export function StyleGuide() {
  const [showModal, setShowModal] = useState(false);
  const [inputValue, setInputValue] = useState("");

  return (
    <div className="py-12 space-y-16">
      <header className="space-y-4">
        <Typography variant="h1" className="text-5xl font-black">Design System</Typography>
        <Typography variant="sub" className="text-xl">A complete overview of the Threadline component library and branding.</Typography>
      </header>

      {/* Typography */}
      <section className="space-y-8">
        <div className="border-b border-divider pb-2">
          <Typography variant="h2">Typography</Typography>
        </div>
        <Card className="p-8 space-y-8">
          <div className="space-y-2">
            <Typography variant="h1">Headline 1 - Frank Ruhl Libre</Typography>
            <Typography variant="body-sm" className="text-text-disabled uppercase tracking-widest font-bold">Variant: h1</Typography>
          </div>
          <div className="space-y-2">
            <Typography variant="h2">Headline 2 - Inter Medium</Typography>
            <Typography variant="body-sm" className="text-text-disabled uppercase tracking-widest font-bold">Variant: h2</Typography>
          </div>
          <div className="space-y-2">
            <Typography variant="h3">Headline 3 - Inter Bold</Typography>
            <Typography variant="body-sm" className="text-text-disabled uppercase tracking-widest font-bold">Variant: h3</Typography>
          </div>
          <div className="space-y-2">
            <Typography variant="body">Body text for regular reading and descriptions. This uses Inter at 14px with normal tracking. It is clean, accessible, and legible.</Typography>
            <Typography variant="body-sm" className="text-text-disabled uppercase tracking-widest font-bold">Variant: body</Typography>
          </div>
          <div className="space-y-2">
            <Typography variant="body-sm">Small body text for meta information and secondary content. Slightly smaller at 13px.</Typography>
            <Typography variant="body-sm" className="text-text-disabled uppercase tracking-widest font-bold">Variant: body-sm</Typography>
          </div>
          <div className="space-y-2">
            <Typography variant="code">ID-1234-AX-5678</Typography>
            <Typography variant="body-sm" className="text-text-disabled uppercase tracking-widest font-bold">Variant: code</Typography>
          </div>
        </Card>
      </section>

      {/* Buttons */}
      <section className="space-y-8">
        <div className="border-b border-divider pb-2">
          <Typography variant="h2">Buttons</Typography>
        </div>
        <Card className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-4">
              <Typography variant="label-micro">Variants</Typography>
              <div className="flex flex-col gap-3">
                <Button variant="brand">Brand Primary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost Button</Button>
                <Button variant="info">Info Button</Button>
                <Button variant="error">Destructive</Button>
              </div>
            </div>
            <div className="space-y-4">
              <Typography variant="label-micro">Sizes</Typography>
              <div className="flex flex-col gap-3 items-start">
                <Button size="lg">Large Button</Button>
                <Button size="default">Default Button</Button>
                <Button size="sm">Small Button</Button>
                <Button size="xs">Tiny Button</Button>
              </div>
            </div>
            <div className="space-y-4">
              <Typography variant="label-micro">With Icons</Typography>
              <div className="flex flex-col gap-3">
                <Button variant="brand"><Plus size={16} /> Add Entry</Button>
                <Button variant="outline"><Search size={16} /> Search</Button>
                <Button variant="ghost" size="icon"><MoreVertical size={18} /></Button>
              </div>
            </div>
            <div className="space-y-4">
              <Typography variant="label-micro">States</Typography>
              <div className="flex flex-col gap-3">
                <Button disabled>Disabled Button</Button>
                <Button variant="brand" className="animate-pulse">Loading State</Button>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* Badges & Status */}
      <section className="space-y-8">
        <div className="border-b border-divider pb-2">
          <Typography variant="h2">Badges & Status</Typography>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="p-8 space-y-6">
            <Typography variant="h3">Base Badges</Typography>
            <div className="flex flex-wrap gap-3">
              <Badge variant="default">Default</Badge>
              <Badge variant="brand">Brand</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="info">Info</Badge>
              <Badge variant="error">Error</Badge>
              <Badge variant="soft">Soft Mono</Badge>
              <Badge variant="outline">Outline</Badge>
            </div>
          </Card>

          <Card className="p-8 space-y-6">
            <Typography variant="h3">Domain Status Badges</Typography>
            <div className="flex flex-wrap gap-3">
              <StatusBadge status="approved" />
              <StatusBadge status="in-progress" />
              <StatusBadge status="completed" />
              <StatusBadge status="conflicts-unresolved" />
              <StatusBadge status="missing" />
              <StatusBadge status="new" />
            </div>
          </Card>

          <Card className="p-8 space-y-6">
            <Typography variant="h3">Confidence Indicators</Typography>
            <div className="flex flex-wrap gap-4">
              <ConfidenceBadge confidence="high" />
              <ConfidenceBadge confidence="medium" />
              <ConfidenceBadge confidence="low" />
            </div>
          </Card>
        </div>
      </section>

      {/* Form Elements */}
      <section className="space-y-8">
        <div className="border-b border-divider pb-2">
          <Typography variant="h2">Form Elements</Typography>
        </div>
        <Card className="p-8">
          <div className="max-w-xl space-y-8">
            <div className="space-y-2">
              <Typography variant="label-micro">Standard Input</Typography>
              <Input 
                placeholder="Enter client name..." 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Select label="Role Selection">
                <option>Clinician</option>
                <option>Admin</option>
                <option>Reviewer</option>
              </Select>
              <Select label="Date Range">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>Custom Range</option>
              </Select>
            </div>
          </div>
        </Card>
      </section>

      {/* Cards & Content */}
      <section className="space-y-8">
        <div className="border-b border-divider pb-2">
          <Typography variant="h2">Cards & Layout</Typography>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Analysis Overview</CardTitle>
              <CardDescription>Review the latest clinical signals detected in the transcript.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-24 flex items-center justify-center bg-gray-50 rounded-lg border border-dashed border-divider">
                <Typography variant="body-sm" className="text-text-disabled">Chart Placeholder</Typography>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-brand">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle>Session #1244</CardTitle>
                <Badge variant="brand">Processing</Badge>
              </div>
              <CardDescription>Oct 14, 2024 • 45 minutes</CardDescription>
            </CardHeader>
            <CardContent>
              <Typography variant="body-sm">Transcript analysis is 85% complete. 12 signals detected for review.</Typography>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Empty States & Feedback */}
      <section className="space-y-8">
        <div className="border-b border-divider pb-2">
          <Typography variant="h2">Feedback & Interstitials</Typography>
        </div>
        <div className="space-y-8">
          <EmptyState 
            icon={FileText}
            title="No Documents Uploaded"
            description="Start by dragging and dropping medical records or clinical assessments for this client."
            actionLabel="Upload First Document"
            onAction={() => {}}
          />
          
          <div className="flex justify-center">
            <Button variant="outline" onClick={() => setShowModal(true)}>
              Preview Modal Flow
            </Button>
          </div>
        </div>
      </section>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Diagnostic Review"
        footer={
          <>
            <Button variant="ghost" onClick={() => setShowModal(false)}>Discard</Button>
            <Button variant="brand" onClick={() => setShowModal(false)}>Submit Review</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Typography variant="body">
            You are about to submit the diagnostic review for <b>Major Depressive Disorder</b>. 
            This will lock the clinical signals for this session.
          </Typography>
          <div className="p-4 bg-primary-light/30 rounded-lg border border-primary/10 flex gap-3">
            <Info className="text-primary shrink-0" size={18} />
            <Typography variant="body-sm" className="text-primary italic">
              Confidence level is high based on 14 cross-verified signals.
            </Typography>
          </div>
        </div>
      </Modal>
    </div>
  );
}
