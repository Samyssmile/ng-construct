import type { AfConstructI18n } from '@neuravision/ng-construct';

/**
 * German texts for all ng-construct components.
 *
 * Wording is neutral (no "du"/"Sie") so the preset fits any product voice; override single
 * components by spreading, e.g. `{ ...AF_I18N_DE, numberInput: { ...AF_I18N_DE.numberInput, parse: '…' } }`.
 *
 * @example
 * providers: [provideConstructI18n(AF_I18N_DE)]
 */
export const AF_I18N_DE: AfConstructI18n = {
  accordion: { expanded: '{heading} aufgeklappt', collapsed: '{heading} zugeklappt' },
  alert: { dismiss: 'Hinweis schließen', dismissed: 'Hinweis geschlossen' },
  appShell: { sidebar: 'Seitennavigation', skipLink: 'Zum Inhalt springen', panel: 'Details' },
  autocomplete: { noResults: 'Keine Treffer', clear: 'Suche leeren', loading: 'Suche läuft …' },
  banner: { close: 'Banner schließen' },
  bottomNav: { navigation: 'Hauptnavigation' },
  breadcrumbs: { navigation: 'Brotkrumennavigation' },
  chart: {
    showTable: 'Datentabelle anzeigen',
    hideTable: 'Datentabelle ausblenden',
    noData: 'Keine Daten vorhanden',
    valueHeader: 'Wert',
    categoryHeader: 'Kategorie',
    seriesHeader: 'Reihe',
    percentHeader: 'Anteil',
    tableSuffix: 'Unter dem Diagramm steht eine Datentabelle.',
    sparklineSummary: '{label}: {count} Punkte, Minimum {min}, Maximum {max}, zuletzt {last}.',
  },
  chip: { remove: 'Entfernen' },
  chipInput: { remove: '{label} entfernen' },
  combobox: { noResults: 'Keine Treffer' },
  dataTable: { selectAll: 'Alle Zeilen auswählen', selectRow: 'Zeile auswählen' },
  datepicker: {
    selectDate: 'Datum wählen',
    clearDate: 'Datum löschen',
    chooseDate: 'Datum wählen',
    chooseDateRange: 'Zeitraum wählen',
    today: 'Heute',
    selectMonth: 'Monat wählen',
    selectYear: 'Jahr wählen',
    switchToMonthView: 'Zur Monatsansicht wechseln',
    switchToYearView: 'Zur Jahresansicht wechseln',
    previousMonth: 'Vorheriger Monat',
    nextMonth: 'Nächster Monat',
    previousYear: 'Vorheriges Jahr',
    nextYear: 'Nächstes Jahr',
    previousYears: 'Vorherige 12 Jahre',
    nextYears: 'Nächste 12 Jahre',
  },
  drawer: { close: 'Seitenleiste schließen' },
  fileUpload: {
    region: 'Datei hochladen',
    dropzone: 'Dateien hierher ziehen oder auswählen',
    browse: 'Dateien auswählen',
    selectedFiles: 'Ausgewählte Dateien',
    remove: '{name} entfernen',
    removed: '{name} entfernt',
    added: '{count} Datei(en) hinzugefügt',
    rejected: '{count} Datei(en) abgelehnt',
    typeNotAccepted: 'Dateityp nicht erlaubt: {name}',
    tooLarge: 'Datei zu groß: {name} ({size})',
  },
  input: { required: 'Pflichtfeld' },
  modal: { close: 'Schließen' },
  navTabs: { navigation: 'Unternavigation' },
  navbar: { navigation: 'Hauptnavigation', openMenu: 'Menü öffnen', closeMenu: 'Menü schließen' },
  durationInput: {
    parse: 'Das verstehe ich nicht als Dauer. Schreib z. B. 1:30 oder 90m.',
    range: 'Gib eine Dauer zwischen {min} und {max} Minuten ein.',
    interpretation: '= {hours} Std. {minutes} Min.',
  },
  numberInput: {
    parse: 'Bitte eine gültige Zahl eingeben.',
    min: 'Der Wert muss mindestens {min} sein.',
    max: 'Der Wert darf höchstens {max} sein.',
    fractionDigits: 'Höchstens {digits} Nachkommastellen.',
  },
  pagination: { navigation: 'Seitennavigation', previous: 'Zurück', next: 'Weiter' },
  select: {
    required: 'Pflichtfeld',
    selectOption: 'Option wählen',
    selected: '{label} ausgewählt',
  },
  selectMenu: {
    selectOption: 'Option wählen',
    opened: '{count} Optionen verfügbar',
    closed: 'Auswahl geschlossen',
    selected: '{label} ausgewählt',
    deselected: '{label} abgewählt',
    countSelected: '{count} Optionen ausgewählt',
  },
  skipLink: { label: 'Zum Hauptinhalt springen' },
  spinner: { loading: 'Wird geladen' },
  stepper: {
    completed: 'erledigt',
    optional: 'optional',
    error: 'fehlerhaft',
    position: 'Schritt {n} von {total}',
  },
  toast: { close: 'Schließen' },
  toolbar: { navigation: 'Hauptnavigation' },
  tree: {
    expanded: '{label} aufgeklappt',
    collapsed: '{label} zugeklappt',
    selected: '{label} ausgewählt',
    toggleLabel: 'Auf- oder zuklappen',
    loadingLabel: 'Wird geladen …',
    emptyMessage: 'Keine Einträge',
    orphanLabel: 'Übergeordneter Eintrag fehlt',
  },
};
