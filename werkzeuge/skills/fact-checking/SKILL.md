---
name: fact-checking
description: "Faktenprüfung für Video-Skripte, Quizfragen und Erklärinhalte: Behauptungen extrahieren, Primärquellen suchen (Fachartikel/DOI, Behörden, Statistikämter, Enzyklopädien als Einstieg), Quellen bewerten, Zahlen/Zitate/Daten verifizieren, Unsicherheiten kennzeichnen, Fiktion als Fiktion markieren und Quellenliste erstellen. Verwenden für jedes Video mit Faktenbehauptungen, Quizantworten, Statistiken oder historischen Angaben (fact check, sources, verify claims, citations)."
---

# Fact Checking

## Wann aktivieren
- Skript/Quiz enthält Fakten, Zahlen, Zitate, Daten, Rekorde, "Studien zeigen".
- Vor Veröffentlichung jedes Wissens-/Quizvideos.

## Grundregeln
- **Nichts erfinden** – keine Studien, Zahlen, Zitate, Quellen.
- Kann eine Behauptung nicht verifiziert werden: umformulieren, abschwächen ("gilt als", "laut X") oder streichen – und das transparent sagen.
- Fiktive Geschichten/Szenarien klar als fiktiv kennzeichnen.

## Workflow
1. **Behauptungen extrahieren** (Tabelle `claims.md`: Nr., Behauptung, Typ: Zahl/Datum/Zitat/Kausalität/Rekord).
2. **Quellen suchen** in dieser Rangfolge:
   - Primär: Fachartikel (DOI via doi.org/Crossref/OpenAlex/PubMed), offizielle Statistik (Destatis, Eurostat, WHO), Gesetzestexte, Originaldokumente.
   - Sekundär: Lehrbücher, seriöse Fachmedien, Enzyklopädien (nur als Einstieg, dann Primärquelle).
3. **Bewerten**: Aktualität, Stichprobe/Methodik, Interessenkonflikte, Replikation, Konsens.
4. **Abgleichen**: genaue Formulierung (Korrelation ≠ Kausalität; "bis zu" ≠ "durchschnittlich"), Einheiten, Jahr der Zahl.
5. **Quiz-Spezial**: Ist die "richtige" Antwort eindeutig? Gibt es Definitionsstreit (z. B. längster Fluss Nil vs. Amazonas)? Falls ja → Frage umformulieren.
6. **Ergebnis**: je Behauptung Status ✅ belegt / ⚠️ umstritten (Formulierung angepasst) / ❌ gestrichen, mit Quellen-URL.
7. **Quellenliste** für Beschreibung/Caption.

## Häufige Fehler
- Zahlen aus Social-Media-Posts/Content-Farmen übernehmen.
- Veraltete Zahlen ohne Jahresangabe.
- Zitate falsch zugeschrieben (Einstein, Buddha …) → Zitat-Datenbanken mit Belegen prüfen.
- Quelle angegeben, aber nicht gelesen.

## Abschlussprüfung
- [ ] Alle Behauptungen in claims.md mit Status.
- [ ] Keine ❌-Behauptung im finalen Skript.
- [ ] Quellenliste vollständig und erreichbar (sofern Netzwerkzugriff besteht; sonst als "nicht online geprüft" markieren).

## Zusammenspiel
Pflicht vor `scriptwriting`-Freigabe; eng mit `psychology-content`, `islamic-content`; Recherche: `deep-research`.
