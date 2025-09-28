// src/app/components/playground/playground.component.ts
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { ComponentPreviewComponent } from '../component-preview/component-preview.component';
import { ComponentPropertiesComponent } from '../component-properties/component-properties.component';
import { CodeViewComponent } from '../code-view/code-view.component';
import { ComponentItem } from '../../interfaces/component.interface';

@Component({
  selector: 'app-playground',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatTabsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    ComponentPreviewComponent,
    ComponentPropertiesComponent,
    CodeViewComponent
  ],
  template: `
    <div class="playground-container" *ngIf="selectedComponent">
      <div class="playground-header">
        <div class="component-info">
          <h2>{{selectedComponent.name}}</h2>
          <p class="component-description">{{selectedComponent.description}}</p>
        </div>
      </div>

      <div class="playground-content">
        <div class="left-panel">
          <mat-tab-group [(selectedIndex)]="activeTabIndex">
            <mat-tab label="Preview">
              <div class="tab-content">
                <app-component-preview 
                  [component]="selectedComponent" 
                  [properties]="currentProperties">
                </app-component-preview>
              </div>
            </mat-tab>
            
            <mat-tab label="Code">
              <div class="tab-content">
                <app-code-view 
                  [component]="selectedComponent" 
                  [properties]="currentProperties">
                </app-code-view>
              </div>
            </mat-tab>
          </mat-tab-group>
        </div>

        <div class="right-panel">
          <app-component-properties 
            [component]="selectedComponent"
            (propertiesChanged)="onPropertiesChanged($event)">
          </app-component-properties>
        </div>
      </div>
    </div>

    <div class="empty-state" *ngIf="!selectedComponent">
      <mat-icon>code</mat-icon>
      <h3>Welcome to UI Component Playground</h3>
      <p>Select a component from the sidebar to start customizing</p>
    </div>
  `,
  styles: [`
    .playground-container {
      height: 100%;
      display: flex;
      flex-direction: column;
    }

    .playground-header {
      padding: 24px;
      border-bottom: 1px solid #e0e0e0;
      background-color: #fafafa;
    }

    .component-info h2 {
      margin: 0 0 8px 0;
      color: #333;
      font-weight: 500;
    }

    .component-description {
      margin: 0;
      color: #666;
      font-size: 14px;
    }

    .playground-content {
      flex: 1;
      display: flex;
      min-height: 0;
    }

    .left-panel {
      flex: 1;
      display: flex;
      flex-direction: column;
      border-right: 1px solid #e0e0e0;
    }

    .right-panel {
      width: 320px;
      min-width: 320px;
      background-color: #fafafa;
    }

    .tab-content {
      padding: 24px;
      height: calc(100vh - 220px);
      overflow: auto;
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100%;
      color: #999;
      text-align: center;
    }

    .empty-state mat-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      margin-bottom: 16px;
    }

    .empty-state h3 {
      margin: 0 0 8px 0;
      color: #666;
    }

    .empty-state p {
      margin: 0;
      font-size: 14px;
    }

    @media (max-width: 1024px) {
      .playground-content {
        flex-direction: column;
      }
      
      .right-panel {
        width: 100%;
      }
    }
  `]
})
export class PlaygroundComponent implements OnChanges {
  @Input() selectedComponent: ComponentItem | null = null;
  
  activeTabIndex = 0;
  currentProperties: any = {};

  constructor(private snackBar: MatSnackBar) {}

  ngOnChanges(changes: SimpleChanges) {
    if (changes['selectedComponent'] && this.selectedComponent) {
      this.currentProperties = { ...this.selectedComponent.defaultProps };
      this.activeTabIndex = 0; // Reset to preview tab
    }
  }

  onPropertiesChanged(properties: any) {
    this.currentProperties = { ...properties };
  }
}
