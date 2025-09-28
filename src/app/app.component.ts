// src/app/app.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { PlaygroundComponent } from './components/playground/playground.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatSidenavModule,
    MatIconModule,
    MatButtonModule,
    SidebarComponent,
    PlaygroundComponent
  ],
  template: `
    <div class="app-container">
      <mat-toolbar color="primary" class="app-toolbar">
        <button mat-icon-button (click)="toggleSidebar()">
          <mat-icon>menu</mat-icon>
        </button>
        <span>UI Component Playground</span>
        <span class="toolbar-spacer"></span>
        <mat-icon>code</mat-icon>
      </mat-toolbar>

      <mat-sidenav-container class="sidenav-container">
        <mat-sidenav 
          #sidenav 
          mode="side" 
          opened="true" 
          class="sidenav"
          [fixedInViewport]="true"
          [fixedTopGap]="64">
          <app-sidebar (componentSelected)="onComponentSelected($event)"></app-sidebar>
        </mat-sidenav>

        <mat-sidenav-content class="main-content">
          <app-playground [selectedComponent]="selectedComponent"></app-playground>
        </mat-sidenav-content>
      </mat-sidenav-container>
    </div>
  `,
  styles: [`
    .app-container {
      height: 100vh;
      display: flex;
      flex-direction: column;
    }

    .app-toolbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
    }

    .toolbar-spacer {
      flex: 1 1 auto;
    }

    .sidenav-container {
      flex: 1;
      margin-top: 64px;
    }

    .sidenav {
      width: 280px;
      background-color: #fafafa;
      border-right: 1px solid #e0e0e0;
    }

    .main-content {
      padding: 0;
      background-color: #ffffff;
    }

    @media (max-width: 768px) {
      .sidenav {
        width: 100%;
      }
    }
  `]
})
export class AppComponent {
  selectedComponent: any = null;

  toggleSidebar() {
    // This would be implemented with ViewChild if needed
  }

  onComponentSelected(component: any) {
    this.selectedComponent = component;
  }
}
