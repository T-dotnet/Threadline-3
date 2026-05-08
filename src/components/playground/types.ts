export type ComponentStatus = 'stable' | 'experimental' | 'deprecated';
export type ViewTab = 'preview' | 'code' | 'docs';
export type Viewport = 'mobile' | 'tablet' | 'desktop';

export interface PropDef {
  name: string;
  type: string;
  default?: string;
  required?: boolean;
  description: string;
}

export interface ComponentExample {
  label: string;
  description?: string;
  code: string;
  render: () => unknown;
}

export interface ComponentEntry {
  id: string;
  name: string;
  category: string;
  description: string;
  status: ComponentStatus;
  sourceFile: string;
  sourceCode: string;
  importExample: string;
  props?: PropDef[];
  examples: ComponentExample[];
  notes?: {
    accessibility?: string[];
    keyboard?: string[];
    aria?: string[];
    usage?: string[];
    antiPatterns?: string[];
    dependencies?: string[];
    related?: string[];
  };
  tags?: string[];
}

export interface CategoryGroup {
  id: string;
  label: string;
  componentIds: string[];
}

export interface TokenEntry {
  name: string;
  value: string;
  cssVar?: string;
  description?: string;
}
