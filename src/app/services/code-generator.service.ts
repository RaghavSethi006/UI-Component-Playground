// src/app/services/code-generator.service.ts
import { Injectable } from '@angular/core';
import { ComponentItem } from '../interfaces/component.interface';

@Injectable({
  providedIn: 'root'
})
export class CodeGeneratorService {

  generateCode(component: ComponentItem, framework: string, props: any): string {
    switch (framework) {
      case 'react':
        return this.generateReactCode(component, props);
      case 'angular':
        return this.generateAngularCode(component, props);
      case 'streamlit':
        return this.generateStreamlitCode(component, props);
      case 'tkinter':
        return this.generateTkinterCode(component, props);
      case 'winui3':
        return this.generateWinUI3Code(component, props);
      default:
        return '// Code generation not implemented for this framework';
    }
  }

  private generateReactCode(component: ComponentItem, props: any): string {
    if (component.id === 'standard-button') {
      return `import React from 'react';
import { Button } from '@mui/material';

function MyButton() {
  return (
    <Button
      variant="${props.variant}"
      color="${props.color}"
      size="${props.size}"
      disabled={${props.disabled}}
      fullWidth={${props.fullWidth}}
      sx={{ borderRadius: '${props.borderRadius}px' }}
    >
      ${props.text}
    </Button>
  );
}

export default MyButton;`;
    }
    return '// Component not implemented';
  }

  private generateAngularCode(component: ComponentItem, props: any): string {
    if (component.id === 'standard-button') {
      return `import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-my-button',
  standalone: true,
  imports: [MatButtonModule],
  template: \`
    <button 
      mat-${props.variant === 'contained' ? 'raised' : props.variant}-button
      color="${props.color}"
      [disabled]="${props.disabled}"
      [class.full-width]="${props.fullWidth}"
      [style.border-radius.px]="${props.borderRadius}">
      ${props.text}
    </button>
  \`,
  styles: [\`
    .full-width {
      width: 100%;
    }
    button {
      ${props.size === 'small' ? 'font-size: 12px; padding: 6px 12px;' : ''}
      ${props.size === 'large' ? 'font-size: 16px; padding: 12px 24px;' : ''}
    }
  \`]
})
export class MyButtonComponent {}`;
    }
    return '// Component not implemented';
  }

  private generateStreamlitCode(component: ComponentItem, props: any): string {
    if (component.id === 'standard-button') {
      return `import streamlit as st

# Custom CSS for button styling
st.markdown("""
<style>
.stButton > button {
    ${props.fullWidth ? 'width: 100%;' : ''}
    border-radius: ${props.borderRadius}px;
    ${props.size === 'small' ? 'font-size: 12px; padding: 0.25rem 0.75rem;' : ''}
    ${props.size === 'large' ? 'font-size: 16px; padding: 0.75rem 1.5rem;' : ''}
}
</style>
""", unsafe_allow_html=True)

# Button component
if st.button("${props.text}", disabled=${props.disabled ? 'True' : 'False'}):
    st.write("Button clicked!")`;
    }
    return '# Component not implemented';
  }

  private generateTkinterCode(component: ComponentItem, props: any): string {
    if (component.id === 'standard-button') {
      return `import tkinter as tk
from tkinter import ttk

def create_button(parent):
    button = ttk.Button(
        parent,
        text="${props.text}",
        state="${props.disabled ? 'disabled' : 'normal'}"
    )
    
    # Configure button styling
    style = ttk.Style()
    style.configure("Custom.TButton",
                   font=("Arial", ${props.size === 'small' ? '8' : props.size === 'large' ? '12' : '10'}))
    
    button.configure(style="Custom.TButton")
    return button

# Example usage
root = tk.Tk()
button = create_button(root)
button.pack(pady=10)
root.mainloop()`;
    }
    return '# Component not implemented';
  }

  private generateWinUI3Code(component: ComponentItem, props: any): string {
    if (component.id === 'standard-button') {
      return `<Button 
    Content="${props.text}"
    IsEnabled="${!props.disabled}"
    ${props.fullWidth ? 'HorizontalAlignment="Stretch"' : ''}
    CornerRadius="${props.borderRadius}"
    ${props.size === 'small' ? 'FontSize="12" Padding="6,4"' : ''}
    ${props.size === 'large' ? 'FontSize="16" Padding="12,8"' : ''}
    Style="{ThemeResource ${props.variant === 'contained' ? 'AccentButton' : 'DefaultButton'}Style}" />`;
    }
    return '<!-- Component not implemented -->';
  }
}
