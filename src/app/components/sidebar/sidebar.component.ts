// src/app/components/sidebar/sidebar.component.ts
import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatExpansionModule } from '@angular/material/expansion';
import { ComponentDataService } from '../../services/component-data.service';
import { ComponentCategory, ComponentItem } from '../../interfaces/component.interface';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, MatListModule, MatIconModule, MatExpansionModule],
  template: `
    <div class="sidebar-content">
      <h3 class="sidebar-title">Components</h3>
      
      <mat-accordion>
        <mat-expansion-panel 
          *ngFor="let category of categories" 
          [expanded]="category.id === 'buttons'">
          <mat-expansion-panel-header>
            <mat-panel-title>
              <mat-icon>{{category.icon}}</mat-icon>
              <span>{{category.name}}</span>
            </mat-panel-title>
          </mat-expansion-panel-header>
          
          <div class="component-list">
            <div 
              *ngFor="let component of category.components"
              class="component-item"
              [class.active]="selectedComponentId === component.id"
              (click)="selectComponent(component)">
              <div class="component-name">{{component.name}}</div>
              <div class="component-description">{{component.description}}</div>
            </div>
            
            <div *ngIf="category.components.length === 0" class="placeholder">
              <span class="placeholder-text">Coming Soon</span>
            </div>
          </div>
        </mat-expansion-panel>
      </mat-accordion>
    </div>
  `,
  styles: [`
    .sidebar-content {
      padding: 16px;
      height: 100%;
    }

    .sidebar-title {
      margin: 0 0 16px 0;
      color: #424242;
      font-weight: 500;
    }

    .mat-expansion-panel-header {
      height: 56px !important;
    }

    .mat-panel-title {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .mat-panel-title mat-icon {
      color: #666;
      font-size: 20px;
      width: 20px;
      height: 20px;
    }

    .component-list {
      padding: 8px 0;
    }

    .component-item {
      padding: 12px 16px;
      cursor: pointer;
      border-radius: 8px;
      margin-bottom: 4px;
      transition: all 0.2s ease;
    }

    .component-item:hover {
      background-color: #f5f5f5;
    }

    .component-item.active {
      background-color: #e3f2fd;
      border-left: 4px solid #2196f3;
    }

    .component-name {
      font-weight: 500;
      color: #333;
      margin-bottom: 4px;
    }

    .component-description {
      font-size: 12px;
      color: #666;
      line-height: 1.4;
    }

    .placeholder {
      text-align: center;
      padding: 24px;
      color: #999;
    }

    .placeholder-text {
      font-style: italic;
      font-size: 14px;
    }
  `]
})
export class SidebarComponent implements OnInit {
  @Output() componentSelected = new EventEmitter<ComponentItem>();
  
  categories: ComponentCategory[] = [];
  selectedComponentId: string | null = null;

  constructor(private componentDataService: ComponentDataService) {}

  ngOnInit() {
    this.categories = this.componentDataService.getCategories();
    // Auto-select the first available component (Standard Button)
    const firstComponent = this.categories
      .find(cat => cat.components.length > 0)?.components[0];
    if (firstComponent) {
      this.selectComponent(firstComponent);
    }
  }

  selectComponent(component: ComponentItem) {
    this.selectedComponentId = component.id;
    this.componentSelected.emit(component);
  }
}
