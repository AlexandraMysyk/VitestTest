# VitestTest

This is a repository with simple code samples to understand the principles of frontend testing 

Step-by-step guide:

1. Projektordner erstellen
  mkdir vitest-demo
  cd vitest-demo
2. Ein neues npm Projekt erstellen
  npm init -y
3. Vitest installieren
   npm install -D vitest
4. package.json anpassen
{
  "name": "vitest-demo",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "test": "vitest",
    "test:run": "vitest run"
  },
  "devDependencies": {
    "vitest": "^4.0.0"
  }
}

"type": "module" erlaubt import und export.

"test": "vitest" startet Vitest im 'watch mode'. Vitest bleibt aktiv und startet Tests neu, wenn Dateien geändert werden.

"test:run": "vitest run" startet die Tests einmal und beendet danach den Prozess. 

5. Projektstruktur und Datei mit Code erstellen.

6. Testdatei erstellen

  In Vitest definiert test einen einzelnen Test, und expect wird für assertions verwendet. Wenn eine assertion fehlschlägt, schlägt der Test fehl.

  'describe' gruppiert zusammengehörige Tests.

  'test' beschreibt eine konkrete Prüfung.

  'expect' beschreibt das erwartete Ergebnis.

  'toBe' prüft einfache Werte: Zahl, String, Boolean.

  'toThrow' prüft, ob eine Funktion einen Fehler wirft.

7. Tests starten

  npm run test

8. Tests nur einmal ausführen

  npm run test:run

9. Tests für Arrays hinzufügen

  'toBe' vergleicht einfache Werte oder dieselbe Referenz.

  'toEqual' vergleicht den Inhalt von Objekten und Arrays.

10. Asynchronen Test hinzufügen
  
    Asynchroner Code gibt oft ein Promise zurück.
  
    'resolves' prüft, ob ein Promise erfolgreich abgeschlossen wird.
  
    'rejects' prüft, ob ein Promise mit Fehler abgelehnt wird.
  
    'async/await' wartet auf das Ergebnis.
    
11. Mock-Funktion hinzufügen
  
    Mock bedeutet: Eine echte Funktion ist durch eine kontrollierte Testfunktion ersetzt. vi.fn() erzeugt eine Mock-Function.

