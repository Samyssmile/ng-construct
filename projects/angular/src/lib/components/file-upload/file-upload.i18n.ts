import { InjectionToken } from '@angular/core';

/** Translatable strings of the file-upload component. */
export interface AfFileUploadI18n {
  /** Accessible name of the drop zone without label. */
  region: string;
  /** Drop zone title. */
  dropzone: string;
  /** Browse button. */
  browse: string;
  /** Accessible name of the file list. */
  selectedFiles: string;
  /** Remove button; {name} is replaced. */
  remove: string;
  /** Announcement; {name} is replaced. */
  removed: string;
  /** Announcement; {count} is replaced. */
  added: string;
  /** Announcement; {count} is replaced. */
  rejected: string;
  /** Error; {name} is replaced. */
  typeNotAccepted: string;
  /** Error; {name} and {size} are replaced. */
  tooLarge: string;
}

/**
 * Injection token to translate file-upload texts; English defaults.
 * Use `provideConstructI18n()` to set all components at once.
 */
export const AF_FILE_UPLOAD_I18N = new InjectionToken<AfFileUploadI18n>('AfFileUploadI18n', {
  factory: () => ({
    region: 'File upload',
    dropzone: 'Drop files here or browse',
    browse: 'Browse files',
    selectedFiles: 'Selected files',
    remove: 'Remove {name}',
    removed: '{name} removed',
    added: '{count} file(s) added',
    rejected: '{count} file(s) rejected',
    typeNotAccepted: 'File type not accepted: {name}',
    tooLarge: 'File too large: {name} ({size})',
  }),
});
