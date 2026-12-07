/* This file is deprecated and will be removed in a future release. Use types.d.ts instead */
/* build: v1.20.1 */
import type {} from '@digdir/designsystemet-types';

// Augment types based on theme
declare module '@digdir/designsystemet-types' {
  export interface ColorDefinitions {
    'basic-palette-1': never;
    'basic-palette-2': never;
    'basic-palette-3': never;
    'palette-1': never;
    'palette-2': never;
    neutral: never;
  }
  export interface SeverityColorDefinitions {
    info: never;
    success: never;
    warning: never;
    danger: never;
  }
}
