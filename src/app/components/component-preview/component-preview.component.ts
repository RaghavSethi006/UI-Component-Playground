// src/app/components/component-preview/component-preview.component.ts
import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { ComponentItem } from '../../interfaces/component.interface';

@Component({
  selector: 'app-component-preview',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatCardModule],
  template: `
    <div class="preview-container">
      <div class="preview-header">
        <h4>Live Preview</h4>
        <p>See your component changes in real-time</p>
      </div>
      
      <div class="preview-stage">
        <div class="component-showcase">
          <!-- Standard Button Preview -->
          <div *ngIf="component?.id === 'standard-button'">
            <button 
              [attr.mat-raised-button]="properties.variant === 'contained' ? '' : null"
              [attr.mat-outlined-button]="properties.variant === 'outlined' ? '' : null"
              [attr.mat-button]="properties.variant === 'text' ? '' : null"
              [color]="properties.color"
              [disabled]="properties.disabled"
              [class.full-width]="properties.fullWidth"
              [style.border-radius.px]="properties.borderRadius"
              [style.font-size.px]="getSizeStyles().fontSize"
              [style.padding]="getSizeStyles().padding"
              class="preview-button"
              (click)="onButtonClick()">
              {{properties.text}}
            </button>
          </div>
          
          <!-- Placeholder for other components -->
          <div *ngIf="component?.id !== 'standard-button'" class="component-placeholder">
            <mat-icon>construction</mat-icon>
            <p>{{component?.name}} preview coming soon</p>
          </div>
        </div>
        
        <div class="preview-info" *ngIf="component?.id === 'standard-button'">
          <div class="property-display">
            <span class="property-label">Current Properties:</span>
            <div class="property-grid">
              <div class="property-item">
                <span class="prop-name">Text:</span>
                <span class="prop-value">{{properties.text}}</span>
              </div>
              <div class="property-item">
                <span class="prop-name">Variant:</span>
                <span class="prop-value">{{properties.variant}}</span>
              </div>
              <div class="property-item">
                <span class="prop-name">Color:</span>
                <span class="prop-value">{{properties.color}}</span>
              </div>
              <div class="property-item">
                <span class="prop-name">Size:</span>
                <span class="prop-value">{{properties.size}}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .preview-container {
      height: 100%;
      display: flex;
      flex-direction: column;
    }

    .preview-header {
      margin-bottom: 24px;
    }

    .preview-header h4 {
      margin: 0 0 8px 0;
      color: #333;
      font-weight: 500;
    }

    .preview-header p {
      margin: 0;
      color: #666;
      font-size: 14px;
    }

    .preview-stage {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 32px;
    }

    .component-showcase {
      background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
      border: 1px solid #e0e0e0;
      border-radius: 12px;
      padding: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 200px;
      position: relative;
    }

    .preview-button {
      transition: all 0.3s ease !important;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1) !important;
    }

    .preview-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15) !important;
    }

    .full-width {
      width: 100% !important;
    }

    .component-placeholder {
      display: flex;
      flex-direction: column;
      align-items: center;
      color: #999;
      text-align: center;
    }

    .component-placeholder mat-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      margin-bottom: 16px;
    }

    .preview-info {
      background-color: #f8f9fa;
      border-radius: 8px;
      padding: 20px;
    }

    .property-label {
      font-weight: 500;
      color: #333;
      margin-bottom: 12px;
      display: block;
    }

    .property-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }

    .property-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 12px;
      background-color: white;
      border-radius: 6px;
      border: 1px solid #e0e0e0;
    }

    .prop-name {
      font-size: 13px;
      color: #666;
      font-weight: 500;
    }

    .prop-value {
      font-size: 13px;
      color: #333;
      font-family: 'Roboto Mono', monospace;
      background-color: #f5f5f5;
      padding: 2px 6px;
      border-radius: 3px;
    }

    @media (max-width: 768px) {
      .property-grid {
        grid-template-columns: 1fr;
      }
      
      .component-showcase {
        padding: 24px;
      }
    }
  `]
})
export class ComponentPreviewComponent implements OnChanges {
  @Input() component: ComponentItem | null = null;
  @Input() properties: any = {};

  ngOnChanges() {
    // Component updates handled by template
  }

  getSizeStyles() {
    switch (this.properties.size) {
      case 'small':
        return { fontSize: 12, padding: '6px 12px' };
      case 'large':
        return { fontSize: 16, padding: '12px 24px' };
      default:
        return { fontSize: 14, padding: '8px 16px' };
    }
  }

  onButtonClick() {
    console.log('Button clicked with properties:', this.properties);
  }
}
