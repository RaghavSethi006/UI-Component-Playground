// src/app/components/code-view/code-view.component.ts
import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ComponentItem, CodeFramework } from '../../interfaces/component.interface';
import { ComponentDataService } from '../../services/component-data.service';
import { CodeGeneratorService } from '../../services/code-generator.service';

@Component({
  selector: 'app-code-view',
  standalone: true,
  imports: [
    CommonModule,
    MatSelectModule,
    MatFormFieldModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatSnackBarModule
  ],
  template: `
    <div class="code-view-container">
      <div class="code-header">
        <div class="header-content">
          <h4>Generated Code</h4>
          <p>Export your component for different frameworks</p>
        </div>
        
        <div class="framework-selector">
          <mat-form-field appearance="outline">
            <mat-label>Framework</mat-label>
            <mat-select [(value)]="selectedFramework" (selectionChange)="onFrameworkChange()">
              <mat-option *ngFor="let framework of frameworks" [value]="framework.id">
                {{framework.name}}
              </mat-option>
            </mat-select>
          </mat-form-field>
        </div>
      </div>

      <div class="code-content">
        <div class="code-display">
          <pre class="code-block"><code [innerHTML]="highlightedCode"></code></pre>
        </div>
        
        <div class="code-actions">
          <button mat-raised-button color="primary" (click)="copyToClipboard()">
            <mat-icon>content_copy</mat-icon>
            Copy Code
          </button>
          
          <button mat-outlined-button (click)="downloadCode()">
            <mat-icon>download</mat-icon>
            Download
          </button>
        </div>
      </div>

      <div class="framework-info" *ngIf="selectedFramework">
        <mat-card class="info-card">
          <mat-card-content>
            <div class="info-header">
              <mat-icon>info</mat-icon>
              <span>{{getFrameworkName()}} Implementation Notes</span>
            </div>
            <div class="info-content">
              <p>{{getFrameworkInfo()}}</p>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .code-view-container {
      height: 100%;
      display: flex;
      flex-direction: column;
    }

    .code-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 24px;
      gap: 24px;
    }

    .header-content h4 {
      margin: 0 0 8px 0;
      color: #333;
      font-weight: 500;
    }

    .header-content p {
      margin: 0;
      color: #666;
      font-size: 14px;
    }

    .framework-selector {
      min-width: 200px;
    }

    .code-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .code-display {
      flex: 1;
      background-color: #1e1e1e;
      border-radius: 8px;
      overflow: hidden;
      border: 1px solid #333;
    }

    .code-block {
      margin: 0;
      padding: 24px;
      background-color: #1e1e1e;
      color: #d4d4d4;
      font-family: 'Roboto Mono', 'Courier New', monospace;
      font-size: 13px;
      line-height: 1.5;
      overflow-x: auto;
      white-space: pre-wrap;
      word-wrap: break-word;
    }

    .code-actions {
      display: flex;
      gap: 12px;
    }

    .code-actions button {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .framework-info {
      margin-top: 24px;
    }

    .info-card {
      background-color: #f8f9fa;
      border: 1px solid #e9ecef;
    }

    .info-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 12px;
      font-weight: 500;
      color: #333;
    }

    .info-header mat-icon {
      color: #2196f3;
      font-size: 20px;
      width: 20px;
      height: 20px;
    }

    .info-content p {
      margin: 0;
      color: #666;
      font-size: 14px;
      line-height: 1.5;
    }

    /* Syntax highlighting */
    .code-block .keyword {
      color: #569cd6;
    }

    .code-block .string {
      color: #ce9178;
    }

    .code-block .comment {
      color: #6a9955;
      font-style: italic;
    }

    .code-block .tag {
      color: #4fc1ff;
    }

    .code-block .attribute {
      color: #9cdcfe;
    }

    .code-block .number {
      color: #b5cea8;
    }

    .code-block .boolean {
      color: #569cd6;
    }

    @media (max-width: 768px) {
      .code-header {
        flex-direction: column;
        align-items: stretch;
      }
      
      .framework-selector {
        min-width: auto;
      }
      
      .code-actions {
        flex-direction: column;
      }
    }
  `]
})
export class CodeViewComponent implements OnChanges {
  @Input() component: ComponentItem | null = null;
  @Input() properties: any = {};

  frameworks: CodeFramework[] = [];
  selectedFramework = 'react';
  generatedCode = '';
  highlightedCode = '';

  constructor(
    private componentDataService: ComponentDataService,
    private codeGeneratorService: CodeGeneratorService,
    private snackBar: MatSnackBar
  ) {
    this.frameworks = this.componentDataService.getFrameworks();
  }

  ngOnChanges() {
    this.generateCode();
  }

  onFrameworkChange() {
    this.generateCode();
  }

  private generateCode() {
    if (!this.component) return;

    this.generatedCode = this.codeGeneratorService.generateCode(
      this.component,
      this.selectedFramework,
      this.properties
    );
    
    this.highlightedCode = this.applyBasicSyntaxHighlighting(this.generatedCode);
  }

  private applyBasicSyntaxHighlighting(code: string): string {
    // Basic syntax highlighting for better readability
    return code
      .replace(/\b(import|export|function|class|const|let|var|return|if|else|for|while|from|default|async|await|try|catch|finally|throw|new|this|super|extends|implements|interface|type|enum|public|private|protected|static|readonly)\b/g, '<span class="keyword">$1</span>')
      .replace(/"([^"]*)"/g, '<span class="string">"$1"</span>')
      .replace(/'([^']*)'/g, '<span class="string">\'$1\'</span>')
      .replace(/`([^`]*)`/g, '<span class="string">`$1`</span>')
      .replace(/\/\/.*$/gm, '<span class="comment">$&</span>')
      .replace(/\/\*[\s\S]*?\*\//g, '<span class="comment">$&</span>')
      .replace(/\b(\d+\.?\d*)\b/g, '<span class="number">$1</span>')
      .replace(/\b(true|false|null|undefined)\b/g, '<span class="boolean">$1</span>')
      .replace(/<(\w+)/g, '<span class="tag">&lt;$1</span>')
      .replace(/(\w+)=/g, '<span class="attribute">$1</span>=');
  }

  copyToClipboard() {
    if (!this.generatedCode) {
      this.showSnackBar('No code to copy', 'warning');
      return;
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(this.generatedCode).then(() => {
        this.showSnackBar('Code copied to clipboard!', 'success');
      }).catch(() => {
        this.fallbackCopy();
      });
    } else {
      this.fallbackCopy();
    }
  }

  private fallbackCopy() {
    try {
      const textArea = document.createElement('textarea');
      textArea.value = this.generatedCode;
      textArea.style.position = 'fixed';
      textArea.style.top = '-9999px';
      textArea.style.left = '-9999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      
      if (document.execCommand('copy')) {
        this.showSnackBar('Code copied to clipboard!', 'success');
      } else {
        this.showSnackBar('Failed to copy code', 'error');
      }
      
      document.body.removeChild(textArea);
    } catch (err) {
      this.showSnackBar('Failed to copy code', 'error');
    }
  }

  downloadCode() {
    if (!this.generatedCode || !this.component) {
      this.showSnackBar('No code to download', 'warning');
      return;
    }

    const framework = this.frameworks.find(f => f.id === this.selectedFramework);
    const extension = this.getFileExtension();
    const filename = `${this.component.name.toLowerCase().replace(/\s+/g, '-')}.${extension}`;
    
    const blob = new Blob([this.generatedCode], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.style.display = 'none';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    window.URL.revokeObjectURL(url);
    this.showSnackBar(`Downloaded ${filename}`, 'success');
  }

  private getFileExtension(): string {
    switch (this.selectedFramework) {
      case 'react':
        return 'jsx';
      case 'vue':
        return 'vue';
      case 'angular':
        return 'ts';
      case 'svelte':
        return 'svelte';
      case 'html':
        return 'html';
      default:
        return 'txt';
    }
  }

  getFrameworkName(): string {
    const framework = this.frameworks.find(f => f.id === this.selectedFramework);
    return framework ? framework.name : 'Framework';
  }

  getFrameworkInfo(): string {
    const frameworkInfo: { [key: string]: string } = {
      'react': 'This React component uses functional components with hooks. Make sure you have React 16.8+ for hook support. Install required dependencies with npm.',
      'vue': 'This Vue component uses the Composition API. Compatible with Vue 3.x. Install Vue CLI or Vite for the best development experience.',
      'angular': 'This Angular component follows the latest Angular practices. Make sure you have Angular CLI installed and the required Angular Material dependencies.',
      'svelte': 'This Svelte component is optimized for Svelte 3+. Use SvelteKit for a full application framework experience.',
      'html': 'This is vanilla HTML/CSS/JavaScript. No framework dependencies required. Can be used directly in any web page.'
    };

    return frameworkInfo[this.selectedFramework] || 'Framework-specific implementation details.';
  }

  private showSnackBar(message: string, type: 'success' | 'error' | 'warning' = 'success') {
    const config: any = {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'top'
    };

    if (type === 'error') {
      config.panelClass = ['error-snackbar'];
    } else if (type === 'warning') {
      config.panelClass = ['warning-snackbar'];
    } else {
      config.panelClass = ['success-snackbar'];
    }

    this.snackBar.open(message, 'Close', config);
  }
}