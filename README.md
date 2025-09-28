# UI Component Playground

A comprehensive Angular-based web application for browsing, customizing, and generating code for UI components across multiple frameworks.

## Features

🎨 **Interactive Component Playground**
- Browse components by category (Text, Buttons, Lists, Forms, etc.)
- Live preview with real-time customization
- Material Design UI with responsive layout

⚙️ **Advanced Customization**
- Dynamic property panels with sliders, toggles, and dropdowns
- Real-time preview updates
- Reset to defaults functionality

💻 **Multi-Framework Code Generation**
- Generate code for React, Angular, Streamlit, Tkinter, and WinUI3
- Syntax highlighting in code view
- Copy to clipboard and download functionality

📱 **Modern UX**
- Responsive design for all screen sizes
- Accessible Material Design components
- Smooth animations and transitions

## Currently Implemented

✅ **Full Button Component Implementation**
- Standard Button with complete customization
- All properties: text, variant, color, size, disabled state, full width, border radius
- Code generation for all 5 frameworks
- Live preview with hover effects

🚧 **Component Categories (Scaffolded)**
- Text & Typography
- Lists  
- Forms & Inputs
- Selectors
- Navigation
- Cards & Containers
- Feedback & Indicators
- Data Display
- Media & Visuals
- Interactive & Advanced

## Installation & Setup

```bash
# Install dependencies
npm install

# Start development server
ng serve

# Build for production
ng build
```

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── sidebar/              # Category navigation
│   │   ├── playground/           # Main workspace
│   │   ├── component-preview/    # Live preview area
│   │   ├── component-properties/ # Customization panel
│   │   └── code-view/           # Code generation & export
│   ├── interfaces/
│   │   └── component.interface.ts # Type definitions
│   ├── services/
│   │   ├── component-data.service.ts    # Component definitions
│   │   └── code-generator.service.ts    # Framework code generation
│   └── app.component.ts
├── styles.scss                  # Global styles
└── index.html
```

## Extending the Playground

### Adding New Components

1. **Define the Component** in `component-data.service.ts`:
```typescript
{
  id: 'new-component',
  name: 'New Component',
  description: 'Component description',
  category: 'buttons',
  properties: [
    {
      name: 'property',
      type: 'text|select|boolean|slider|color',
      label: 'Property Label',
      default: 'defaultValue',
      options: ['option1', 'option2'] // for select type
    }
  ],
  defaultProps: {
    property: 'defaultValue'
  }
}
```

2. **Add Preview Logic** in `component-preview.component.ts`:
```typescript
<div *ngIf="component?.id === 'new-component'">
  <!-- Component preview template -->
</div>
```

3. **Implement Code Generation** in `code-generator.service.ts`:
```typescript
private generateReactCode(component: ComponentItem, props: any): string {
  if (component.id === 'new-component') {
    return `// React implementation`;
  }
  // ... other cases
}
```

### Adding New Frameworks

1. Add framework definition to `component-data.service.ts`
2. Implement code generation logic in `code-generator.service.ts`
3. Add framework-specific information in `code-view.component.ts`

## Usage Examples

### Basic Usage
1. Select "Buttons → Standard Button" from sidebar
2. Customize properties in the right panel
3. View live preview in the Preview tab
4. Switch to Code tab to see generated code
5. Select framework from dropdown
6. Copy or download the generated code

### Customization Features
- **Text**: Change button label
- **Variant**: contained, outlined, or text style
- **Color**: primary, secondary, success, warning, error
- **Size**: small, medium, large
- **State**: enabled/disabled toggle
- **Layout**: full width option
- **Styling**: adjustable border radius (0-50px)

## Technical Implementation

### Architecture
- **Standalone Components**: Modern Angular approach with standalone components
- **Reactive Forms**: Dynamic form generation based on component properties
- **Material Design**: Consistent UI using Angular Material
- **Type Safety**: Full TypeScript implementation with interfaces
- **Modular Services**: Separation of concerns with dedicated services

### Key Technologies
- Angular 17+ with standalone components
- Angular Material for UI components
- Reactive Forms for dynamic property controls
- CSS Grid and Flexbox for responsive layouts
- TypeScript for type safety
- RxJS for reactive programming

### Performance Features
- **Lazy Loading**: Components load on demand
- **Change Detection**: Optimized with OnPush strategy where applicable
- **Memory Management**: Proper subscription handling
- **Responsive Design**: Mobile-first approach

## Browser Support
- Chrome 88+
- Firefox 85+
- Safari 14+
- Edge 88+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Implement new components or features
4. Add comprehensive tests
5. Submit a pull request

## License
MIT License - feel free to use in your projects!

---

**Next Steps for Full Implementation:**
1. Add remaining component categories
2. Implement color picker for advanced styling
3. Add component variants and states
4. Enhance code generation with more frameworks
5. Add export to popular design tools
6. Implement component library management
7. Add collaborative features and sharing

This Angular playground provides a solid foundation for a comprehensive UI component development tool with modern architecture and extensible design patterns.