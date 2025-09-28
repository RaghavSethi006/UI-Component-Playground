// src/app/services/component-data.service.ts
import { Injectable } from '@angular/core';
import { ComponentCategory, ComponentItem, CodeFramework } from '../interfaces/component.interface';

@Injectable({
  providedIn: 'root'
})
export class ComponentDataService {
  private categories: ComponentCategory[] = [
    {
      id: 'text',
      name: 'Text & Typography',
      icon: 'text_fields',
      components: [
        {
          id: 'heading',
          name: 'Heading',
          description: 'Text headings with different sizes',
          category: 'text',
          properties: [],
          defaultProps: {}
        },
        {
          id: 'paragraph',
          name: 'Paragraph',
          description: 'Body text paragraphs',
          category: 'text',
          properties: [],
          defaultProps: {}
        }
      ]
    },
    {
      id: 'buttons',
      name: 'Buttons',
      icon: 'smart_button',
      components: [
        {
          id: 'standard-button',
          name: 'Standard Button',
          description: 'Basic button with customizable properties',
          category: 'buttons',
          properties: [
            {
              name: 'text',
              type: 'text',
              label: 'Button Text',
              default: 'Click Me'
            },
            {
              name: 'variant',
              type: 'select',
              label: 'Variant',
              default: 'contained',
              options: ['contained', 'outlined', 'text']
            },
            {
              name: 'color',
              type: 'select',
              label: 'Color',
              default: 'primary',
              options: ['primary', 'secondary', 'success', 'warning', 'error']
            },
            {
              name: 'size',
              type: 'select',
              label: 'Size',
              default: 'medium',
              options: ['small', 'medium', 'large']
            },
            {
              name: 'disabled',
              type: 'boolean',
              label: 'Disabled',
              default: false
            },
            {
              name: 'fullWidth',
              type: 'boolean',
              label: 'Full Width',
              default: false
            },
            {
              name: 'borderRadius',
              type: 'slider',
              label: 'Border Radius',
              default: 4,
              min: 0,
              max: 50,
              step: 1
            }
          ],
          defaultProps: {
            text: 'Click Me',
            variant: 'contained',
            color: 'primary',
            size: 'medium',
            disabled: false,
            fullWidth: false,
            borderRadius: 4
          }
        }
      ]
    },
    {
      id: 'lists',
      name: 'Lists',
      icon: 'list',
      components: []
    },
    {
      id: 'forms',
      name: 'Forms & Inputs',
      icon: 'input',
      components: []
    },
    {
      id: 'selectors',
      name: 'Selectors',
      icon: 'check_box',
      components: []
    },
    {
      id: 'navigation',
      name: 'Navigation',
      icon: 'navigation',
      components: []
    },
    {
      id: 'cards',
      name: 'Cards & Containers',
      icon: 'featured_video',
      components: []
    },
    {
      id: 'feedback',
      name: 'Feedback & Indicators',
      icon: 'feedback',
      components: []
    },
    {
      id: 'data',
      name: 'Data Display',
      icon: 'table_chart',
      components: []
    },
    {
      id: 'media',
      name: 'Media & Visuals',
      icon: 'image',
      components: []
    },
    {
      id: 'interactive',
      name: 'Interactive & Advanced',
      icon: 'widgets',
      components: []
    }
  ];

  private frameworks: CodeFramework[] = [
    { id: 'react', name: 'React', extension: 'jsx' },
    { id: 'angular', name: 'Angular', extension: 'ts' },
    { id: 'streamlit', name: 'Streamlit', extension: 'py' },
    { id: 'tkinter', name: 'Tkinter', extension: 'py' },
    { id: 'winui3', name: 'WinUI 3', extension: 'xaml' }
  ];

  getCategories(): ComponentCategory[] {
    return this.categories;
  }

  getFrameworks(): CodeFramework[] {
    return this.frameworks;
  }

  getComponentById(id: string): ComponentItem | undefined {
    for (const category of this.categories) {
      const component = category.components.find(comp => comp.id === id);
      if (component) return component;
    }
    return undefined;
  }
}