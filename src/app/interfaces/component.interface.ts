// src/app/interfaces/component.interface.ts
export interface ComponentCategory {
  id: string;
  name: string;
  icon: string;
  components: ComponentItem[];
}

export interface ComponentItem {
  id: string;
  name: string;
  description: string;
  category: string;
  properties: ComponentProperty[];
  defaultProps: { [key: string]: any };
}

export interface ComponentProperty {
  name: string;
  type: 'text' | 'color' | 'number' | 'boolean' | 'select' | 'slider';
  label: string;
  default: any;
  options?: string[];
  min?: number;
  max?: number;
  step?: number;
}

export interface CodeFramework {
  id: string;
  name: string;
  extension: string;
}
