// src/app/components/component-properties/component-properties.component.ts
import { Component, Input, Output, EventEmitter, OnInit, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSliderModule } from '@angular/material/slider';
import { MatIconModule } from '@angular/material/icon';
import { ComponentItem } from '../../interfaces/component.interface';

@Component({
  selector: 'app-component-properties',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSlideToggleModule,
    MatSliderModule,
    MatIconModule
  ],
  template: `
    <div class="properties-panel" *ngIf="component">
      <div class="panel-header">
        <mat-icon>tune</mat-icon>
        <h4>Customize Properties</h4>
      </div>

      <div class="properties-content">
        <form [formGroup]="propertiesForm" *ngIf="propertiesForm">
          <div class="property-group" *ngFor="let property of component.properties">
            
            <!-- Text Input -->
            <mat-form-field appearance="outline" *ngIf="property.type === 'text'">
              <mat-label>{{property.label}}</mat-label>
              <input matInput [formControlName]="property.name" placeholder="{{property.label}}">
            </mat-form-field>

            <!-- Select Dropdown -->
            <mat-form-field appearance="outline" *ngIf="property.type === 'select'">
              <mat-label>{{property.label}}</mat-label>
              <mat-select [formControlName]="property.name">
                <mat-option *ngFor="let option of property.options" [value]="option">
                  {{option | titlecase}}
                </mat-option>
              </mat-select>
            </mat-form-field>

            <!-- Boolean Toggle -->
            <div class="toggle-group" *ngIf="property.type === 'boolean'">
              <label class="toggle-label">{{property.label}}</label>
              <mat-slide-toggle [formControlName]="property.name" color="primary">
              </mat-slide-toggle>
            </div>

            <!-- Slider -->
            <div class="slider-group" *ngIf="property.type === 'slider'">
              <label class="slider-label">
                {{property.label}}: 
                <span class="slider-value">{{propertiesForm.get(property.name)?.value}}</span>
              </label>
              <mat-slider 
                [min]="property.min || 0" 
                [max]="property.max || 100"
                [step]="property.step || 1"
                discrete
                [showTickMarks]="false">
                <input matSliderThumb [formControlName]="property.name">
              </mat-slider>
            </div>

          </div>
        </form>

        <div class="property-actions">
          <button mat-button (click)="resetToDefaults()" class="reset-button">
            <mat-icon>refresh</mat-icon>
            Reset to Defaults
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .properties-panel {
      height: 100%;
      display: flex;
      flex-direction: column;
      background-color: #fafafa;
    }

    .panel-header {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 24px;
      border-bottom: 1px solid #e0e0e0;
      background-color: white;
    }

    .panel-header mat-icon {
      color: #666;
    }

    .panel-header h4 {
      margin: 0;
      color: #333;
      font-weight: 500;
    }

    .properties-content {
      flex: 1;
      padding: 24px;
      overflow-y: auto;
    }

    .property-group {
      margin-bottom: 24px;
    }

    .mat-form-field {
      width: 100%;
    }

    .toggle-group {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 0;
      border-bottom: 1px solid #e0e0e0;
    }

    .toggle-label {
      font-size: 14px;
      color: #333;
      font-weight: 500;
    }

    .slider-group {
      padding: 16px 0;
    }

    .slider-label {
      display: block;
      font-size: 14px;
      color: #333;
      font-weight: 500;
      margin-bottom: 12px;
    }

    .slider-value {
      color: #2196f3;
      font-weight: 600;
      background-color: #e3f2fd;
      padding: 2px 6px;
      border-radius: 4px;
      font-family: 'Roboto Mono', monospace;
    }

    .mat-slider {
      width: 100%;
    }

    .property-actions {
      margin-top: 32px;
      padding-top: 24px;
      border-top: 1px solid #e0e0e0;
    }

    .reset-button {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #666;
    }

    .reset-button:hover {
      background-color: #f5f5f5;
    }
  `]
})
export class ComponentPropertiesComponent implements OnInit, OnChanges {
  @Input() component: ComponentItem | null = null;
  @Output() propertiesChanged = new EventEmitter<any>();

  propertiesForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.initializeForm();
  }

  ngOnChanges() {
    if (this.component) {
      this.initializeForm();
    }
  }

  private initializeForm() {
    if (!this.component) return;

    const formControls: any = {};
    this.component.properties.forEach(prop => {
      formControls[prop.name] = [prop.default];
    });

    this.propertiesForm = this.fb.group(formControls);

    // Subscribe to form changes
    this.propertiesForm.valueChanges.subscribe(values => {
      this.propertiesChanged.emit(values);
    });

    // Emit initial values
    this.propertiesChanged.emit(this.propertiesForm.value);
  }

  resetToDefaults() {
    if (!this.component) return;
    
    const defaultValues: any = {};
    this.component.properties.forEach(prop => {
      defaultValues[prop.name] = prop.default;
    });

    this.propertiesForm.patchValue(defaultValues);
  }
}
