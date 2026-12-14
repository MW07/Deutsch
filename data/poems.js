// ============================================================================
// VOLLSTÄNDIGE GEDICHTANALYSEN MIT MARKIERTEN TEXTSTELLEN & ERKLÄRUNGEN
// Kategorien für Markierungen:
//   - "stilmittel" : Sprachliche Bilder & rhetorische Mittel (Violett)
//   - "form"       : Form, Metrum, Klang, Syntax (Blau)
//   - "motiv"      : Zentrale Motive, Thema & Epochenbezug (Smaragdgrün)
// ============================================================================

window.POEMS_DATA = [
    {
        id: "der-irre-spielmann",
        title: "Der irre Spielmann",
        author: "Joseph von Eichendorff",
        year: "1815",
        epoch: "Romantik",
        badge: "Klausur-Fokus",
        summary: "Verlust der geborgenen Kindheit und Heimat durch leichtsinnigen Freiheitsdrang; die Fremde wird zur schuldhaften, ruhelosen Irrfahrt bis zur Todessehnsucht.",
        stanzas: [
            [
                "Aus stiller Kindheit unschuldiger Hut",
                "Trieb mich der tolle, frevelnde Mut.",
                "Seit ich da draußen so frei nun bin,",
                "Find ich nicht wieder nach Hause mich hin."
            ],
            [
                "Durchs Leben jag ich manch trügrisch Bild,",
                "Wer ist der Jäger da? wer ist das Wild?",
                "Es pfeift der Wind mir schneidend durchs Haar,",
                "Ach Welt, wie bist du so kalt und klar!"
            ],
            [
                "Du frommes Kindlein im stillen Haus,",
                "Schau nicht so lüstern zum Fenster hinaus!",
                "Frag mich nicht, Kindlein, woher und wohin?",
                "Weiß ich doch selber nicht, wo ich bin!"
            ],
            [
                "Von Sünde und Reue zerrissen die Brust,",
                "Wie rasend in verzweifelter Lust,",
                "Brech ich im Fluge mir Blumen zum Strauß,",
                "Wird doch kein fröhlicher Kranz daraus! –"
            ],
            [
                "Ich möcht in den tiefsten Wald wohl hinein,",
                "Recht aus der Brust den Jammer zu schrein,",
                "Ich möchte reiten ans Ende der Welt,",
                "Wo der Mond und die Sonne hinunterfällt."
            ],
            [
                "Wo schwindelnd beginnt die Ewigkeit,",
                "Wie ein Meer, so erschrecklich still und weit,",
                "Da sinken all Ström und Segel hinein,",
                "Da wird es wohl endlich auch ruhig sein."
            ]
        ],
        annotations: [
            {
                id: "s1-1",
                verse: 1,
                quote: "stiller Kindheit unschuldiger Hut",
                category: "motiv",
                label: "Heimat- & Kindheitsmotiv (Inversion)",
                explanation: "Die vorangestellte Genitivkonstruktion betont die verlorene Geborgenheit. Heimat wird mit Unschuld, Schutz („Hut“) und Ruhe verknüpft."
            },
            {
                id: "s1-2",
                verse: 2,
                quote: "tolle, frevelnde Mut",
                category: "stilmittel",
                label: "Wertende Adjektive / Personifikation",
                explanation: "Der eigene Aufbruch wird rückblickend als maßlos („toll“) und sündhaft („frevelnd“) verurteilt. Der Mut erscheint als fremde Kraft, die das Ich „trieb“."
            },
            {
                id: "s1-3",
                verse: 3,
                quote: "da draußen so frei",
                category: "motiv",
                label: "Ambivalenz der Freiheit",
                explanation: "Die vermeintliche Freiheit „da draußen“ (Fremde) erweist sich sofort als Orientierungsverlust: Im folgenden Vers findet das Ich nicht mehr „nach Hause“ zurück."
            },
            {
                id: "s2-1",
                verse: 6,
                quote: "Wer ist der Jäger da? wer ist das Wild?",
                category: "stilmittel",
                label: "Rhetorische Fragen & Anapher",
                explanation: "Die doppelte rhetorische Frage mit Anapher („Wer ist...“) drückt totalen Identitätsverlust aus: Das Ich weiß nicht mehr, ob es selbst handelt (Jäger) oder getrieben wird (Wild)."
            },
            {
                id: "s2-2",
                verse: 7,
                quote: "pfeift der Wind mir schneidend",
                category: "form",
                label: "Lautmalerei & Metapher",
                explanation: "„Pfeift“ macht den Sturm hörbar (Onomatopoesie), „schneidend“ überträgt körperlichen Schmerz auf den Wind – die Natur spiegelt die innere Kälte und Feindseligkeit der Welt."
            },
            {
                id: "s2-3",
                verse: 8,
                quote: "Ach Welt, wie bist du so kalt und klar!",
                category: "stilmittel",
                label: "Apostrophe, Personifikation & Alliteration",
                explanation: "Das Ich spricht die „Welt“ direkt an (Apostrophe). Die Alliteration „kalt und klar“ betont die ernüchternde, gefühllose Realität ohne romantischen Zauber."
            },
            {
                id: "s3-1",
                verse: 9,
                quote: "Du frommes Kindlein im stillen Haus",
                category: "motiv",
                label: "Kontrastfigur & Schwellenmotiv",
                explanation: "Das behütete Kind im „stillen Haus“ bildet den scharfen Gegenpol zum ruhelosen Spielmann draußen. Im nächsten Vers warnt er vor dem typisch romantischen „Fenster“-Blick in die Ferne."
            },
            {
                id: "s3-2",
                verse: 11,
                quote: "woher und wohin",
                category: "form",
                label: "Alliteration & Sinnverlust",
                explanation: "Die klangliche Verbindung bündelt die existenzielle Ratlosigkeit des Wanderers, der weder Herkunft noch Ziel kennt."
            },
            {
                id: "s4-1",
                verse: 13,
                quote: "Von Sünde und Reue zerrissen die Brust",
                category: "stilmittel",
                label: "Metapher (innere Zerrissenheit)",
                explanation: "Schuldgefühle („Sünde und Reue“) werden körperlich als Zerreißung dargestellt – typisch für die dunkle Seite der Romantik."
            },
            {
                id: "s4-2",
                verse: 15,
                quote: "Blumen zum Strauß",
                category: "stilmittel",
                label: "Metapher für flüchtiges Glück",
                explanation: "Das hastige Pflücken „im Fluge“ steht für flüchtige Genüsse in der Fremde, die jedoch kein dauerhaftes Glück („kein fröhlicher Kranz“, V. 16) ergeben. Der Gedankenstrich am Strophenende markiert einen tiefen Einschnitt."
            },
            {
                id: "s5-1",
                verse: 17,
                quote: "Ich möcht in den tiefsten Wald wohl hinein",
                category: "motiv",
                label: "Waldmotiv & Anapher (Str. 5)",
                explanation: "Der „tiefste Wald“ dient nicht als Idylle, sondern als Zufluchtsort für den verzweifelten Schrei. Die Anapher „Ich möcht(e)...“ (V. 17, 19) steigert den Wunsch nach Weltflucht."
            },
            {
                id: "s5-2",
                verse: 19,
                quote: "reiten ans Ende der Welt",
                category: "stilmittel",
                label: "Hyperbel & Grenzmotiv",
                explanation: "Die räumliche Übertreibung markiert die Sehnsucht, das irdische Dasein ganz hinter sich zu lassen."
            },
            {
                id: "s6-1",
                verse: 22,
                quote: "Wie ein Meer, so erschrecklich still und weit",
                category: "stilmittel",
                label: "Vergleich & Oxymoron-Spannung",
                explanation: "Die Ewigkeit (der Tod) wird mit einem endlosen Meer verglichen. „Erschrecklich still“ verbindet Angst vor dem Unbekannten mit der Sehnsucht nach endgültiger Ruhe."
            },
            {
                id: "s6-2",
                verse: 24,
                quote: "Da wird es wohl endlich auch ruhig sein.",
                category: "form",
                label: "Anapher & Schluss-Auflösung",
                explanation: "Die Anapher „Da... / Da...“ (V. 23–24) bremst das gehetzte Tempo des Gedichts ab. Die anfangs verlorene „stille“ Kindheit kehrt nur noch als Hoffnung auf Ruhe im Tod zurück."
            }
        ],
        analysis: {
            einleitung: "Das Gedicht „Der irre Spielmann“ von Joseph von Eichendorff (1815, aus dem Roman „Ahnung und Gegenwart“) gehört zur Romantik und thematisiert die Schattenseite des romantischen Wanderns. Deutungshypothese: Der leichtsinnige Aufbruch aus der geborgenen Heimat der Kindheit führt nicht in beglückende Freiheit, sondern in Schuld, Identitätsverlust und Todessehnsucht.",
            form: "6 Strophen à 4 Verse im Paarreim (aabb). Durchgehend vierhebiges, frei gefülltes Metrum (Wechsel aus Jamben und Anapästen) mit durchgehend männlichen (stumpfen) Kadenzen. Dieser vorwärtstreibende, zugleich unruhig-holprige Rhythmus spiegelt das ruhelose Getriebensein des lyrischen Ichs unmittelbar wider.",
            strophen: [
                { nr: "Str. 1", text: "Rückblick auf den Aufbruch: Die „stille Kindheit“ steht für Heimat und Unschuld; der „frevelnde Mut“ führt in eine Freiheit, aus der es keinen Rückweg nach Hause mehr gibt." },
                { nr: "Str. 2", text: "Erfahrung der Fremde: Rastlose Jagd nach Illusionen („trügrisch Bild“), Identitätsverlust (Jäger/Wild) und eine feindselige, kalte Welt." },
                { nr: "Str. 3", text: "Warnung an das „fromme Kindlein“: Kontrast zwischen geborgenem Innenraum (Haus) und gefährlicher Fremde; das Ich hat jede Orientierung verloren." },
                { nr: "Str. 4", text: "Innere Krise: Zerrissenheit durch Sünde und Reue; flüchtige Genüsse („Blumen“) fügen sich nicht mehr zu echtem Lebensglück („Kranz“)." },
                { nr: "Str. 5", text: "Fluchtwunsch: Sehnsucht, den Schmerz im tiefsten Wald herauszuschreien und bis ans „Ende der Welt“ zu entkommen." },
                { nr: "Str. 6", text: "Todessehnsucht: Die Ewigkeit erscheint als ungeheures, stilles Meer – erst im Tod hofft der ruhelose Spielmann auf Frieden." }
            ],
            epoche: "Typisch für die Romantik sind Wandermotiv, Spielmannsfigur, Fenster-/Schwellenmotiv, Wald und Natur als Seelenspiegel. Gleichzeitig zeigt Eichendorff die „dunkle Romantik“: Freiheit ohne Bindung an Heimat und Glauben endet in Entfremdung und Verlorenheit.",
            schluss: "Die Deutungshypothese bestätigt sich vollständig: Aus dem romantischen Aufbruch wird ein tragischer Heimatverlust. Erst in der letzten Strophe weicht die gehetzte Unruhe der Hoffnung auf ewige Ruhe im Tod."
        }
    },
    {
        id: "mut",
        title: "Mut!",
        author: "Wilhelm Müller",
        year: "1823/24",
        epoch: "Spätromantik",
        badge: "Klausur-Fokus",
        summary: "Ein einsamer Wanderer trotzt Schnee, Kälte und innerem Schmerz durch demonstrativen, künstlichen Optimismus bis hin zur provokanten Selbstvergöttlichung.",
        stanzas: [
            [
                "Fliegt der Schnee mir ins Gesicht,",
                "Schüttl ich ihn herunter.",
                "Wenn mein Herz im Busen spricht,",
                "Sing ich hell und munter."
            ],
            [
                "Höre nicht, was es mir sagt,",
                "Habe keine Ohren.",
                "Fühle nicht, was es mir klagt,",
                "Klagen ist für Toren."
            ],
            [
                "Lustig in die Welt hinein",
                "Gegen Wind und Wetter!",
                "Will kein Gott auf Erden sein,",
                "Sind wir selber Götter!"
            ]
        ],
        annotations: [
            {
                id: "m1-1",
                verse: 1,
                quote: "Fliegt der Schnee mir ins Gesicht",
                category: "motiv",
                label: "Winter- & Kältemotiv",
                explanation: "Die eisige Natur greift den Wanderer aktiv an („fliegt“). Anders als in der Frühromantik ist die Natur hier feindselig und abweisend."
            },
            {
                id: "m1-2",
                verse: 3,
                quote: "mein Herz im Busen spricht",
                category: "stilmittel",
                label: "Personifikation",
                explanation: "Das Herz steht für den verdrängten inneren Schmerz, der sich zu Wort meldet – das lyrische Ich versucht es sofort durch lautes Singen zu übertönen."
            },
            {
                id: "m1-3",
                verse: 4,
                quote: "Sing ich hell und munter.",
                category: "stilmittel",
                label: "Scheinbare Fröhlichkeit / Kontrast",
                explanation: "Das Singen ist kein Ausdruck echter Freude, sondern ein bewusster Abwehrmechanismus gegen die eigene Verzweiflung."
            },
            {
                id: "m2-1",
                verse: 5,
                quote: "Höre nicht, was es mir sagt,",
                category: "form",
                label: "Ellipse & Parallelismus (V. 5–7)",
                explanation: "Das Subjekt „Ich“ wird weggelassen (Ellipse), die Sätze folgen demselben starren Bauplan („Höre nicht... / Fühle nicht...“). Das wirkt knapp, befehlshaft und gewaltsam diszipliniert."
            },
            {
                id: "m2-2",
                verse: 6,
                quote: "Habe keine Ohren.",
                category: "stilmittel",
                label: "Metapher für Gefühlsverdrängung",
                explanation: "Das Ich macht sich selbst taub gegenüber dem eigenen Leiden – ein deutliches Zeichen dafür, wie unerträglich der Schmerz eigentlich ist."
            },
            {
                id: "m2-3",
                verse: 8,
                quote: "Klagen ist für Toren.",
                category: "motiv",
                label: "Sentenzhafte Abwertung der Schwäche",
                explanation: "Durch diese harte Selbstermahnung verbietet sich das Ich jedes Mitleid mit sich selbst."
            },
            {
                id: "m3-1",
                verse: 9,
                quote: "Lustig in die Welt hinein",
                category: "stilmittel",
                label: "Bittere Ironie & Ausruf",
                explanation: "Im Kontext der Verzweiflung wirkt das scheinbar fröhliche „Lustig“ sarkastisch und gezwungen – der „Mut“ ist Galgenhumor."
            },
            {
                id: "m3-2",
                verse: 10,
                quote: "Gegen Wind und Wetter!",
                category: "stilmittel",
                label: "Alliteration & Trotz",
                explanation: "Die Alliteration („Wind und Wetter“) unterstreicht die kämpferische Haltung: Wandern ist kein Genuss mehr, sondern ein Überlebenskampf gegen die Elemente."
            },
            {
                id: "m3-3",
                verse: 12,
                quote: "Sind wir selber Götter!",
                category: "stilmittel",
                label: "Hyperbel & Hybris",
                explanation: "Als Reaktion auf die erfahrene Gottverlassenheit (V. 11) steigert sich der Trotz ins Maßlose: Der verzweifelte Mensch erklärt sich selbst zum Gott (provokante Selbstermächtigung)."
            }
        ],
        analysis: {
            einleitung: "Das Gedicht „Mut!“ von Wilhelm Müller (1823/24, Nr. 22 aus dem Liederzyklus „Winterreise“) stammt aus der Spätromantik. Deutungshypothese: Der titelgebende „Mut“ ist keine echte Lebensfreude, sondern verzweifelter Trotz und gewaltsame Gefühlsverdrängung eines einsamen Wanderers in einer kalten, gottverlassenen Welt.",
            form: "3 Strophen à 4 Verse im Kreuzreim (abab; in Str. 3 unreiner Reim „Wetter / Götter“). Streng regelmäßiger Trochäus im Wechsel aus 4-hebig männlich (V. 1, 3) und 3-hebig weiblich (V. 2, 4). Der straffe, marschartige Rhythmus erzeugt Entschlossenheit und übertönt formal die innere Not.",
            strophen: [
                { nr: "Str. 1", text: "Äußere Kälte (Schnee) und innere Stimme (Herz) werden aktiv abgeschüttelt bzw. durch lautes, scheinbar munteres Singen übertönt." },
                { nr: "Str. 2", text: "Radikale Selbstverhärtung: Durch knappe Ellipsen verbietet sich das lyrische Ich jedes Hören, Fühlen und Klagen." },
                { nr: "Str. 3", text: "Höhepunkt des Trotzes: Aufbruch „gegen Wind und Wetter“ und provokante Selbstvergöttlichung angesichts einer gottverlassenen Welt." }
            ],
            epoche: "Schlüsseltext der Spätromantik: Das klassische romantische Wandermotiv wird gebrochen. Statt Harmonie mit Natur und Gott dominieren Kälte, Einsamkeit, Desillusionierung und religiöse Krise.",
            schluss: "Die Deutungshypothese wird voll bestätigt: Gerade der forcierte Optimismus („Sing ich hell und munter“, „Lustig“) und die übersteigerte Schlusszeile („Sind wir selber Götter!“) entlarven die tiefe Verzweiflung des Wanderers."
        }
    },
    {
        id: "mondnacht",
        title: "Mondnacht",
        author: "Joseph von Eichendorff",
        year: "1837",
        epoch: "Romantik",
        badge: "Klassiker",
        summary: "Eine stille, traumhafte Nacht vereint Himmel und Erde; am Ende weitet sich die Seele des lyrischen Ichs und strebt im Konjunktiv einer ewigen Heimat entgegen.",
        stanzas: [
            [
                "Es war, als hätt der Himmel",
                "Die Erde still geküßt,",
                "Daß sie im Blütenschimmer",
                "Von ihm nun träumen müßt."
            ],
            [
                "Die Luft ging durch die Felder,",
                "Die Ähren wogten sacht,",
                "Es rauschten leis die Wälder,",
                "So sternklar war die Nacht."
            ],
            [
                "Und meine Seele spannte",
                "Weit ihre Flügel aus,",
                "Flog durch die stillen Lande,",
                "Als flöge sie nach Haus."
            ]
        ],
        annotations: [
            {
                id: "mo1-1",
                verse: 1,
                quote: "Es war, als hätt der Himmel",
                category: "form",
                label: "Irrealer Konjunktiv II & Märchenformel",
                explanation: "„Es war“ erinnert an Märchen; der Konjunktiv („als hätt“) entrückt die Szene aus der nüchternen Realität ins Traumhafte und Ahnungsvolle."
            },
            {
                id: "mo1-2",
                verse: 2,
                quote: "Die Erde still geküßt",
                category: "stilmittel",
                label: "Personifikation & Vereinigung",
                explanation: "Himmel und Erde werden als Liebende vermenschlicht – ein zentrales romantisches Bild für die Harmonie zwischen Jenseits (Himmel) und Diesseits (Erde)."
            },
            {
                id: "mo1-3",
                verse: 3,
                quote: "Blütenschimmer",
                category: "stilmittel",
                label: "Neologismus & Assonanz (mit „Himmel“)",
                explanation: "Die poetische Wortneuschöpfung verbindet Natur und sanftes Mondlicht. Zusammen mit „Himmel“ (V. 1) entsteht ein weicher, unreiner Reim (Assonanz), der schwebend wirkt."
            },
            {
                id: "mo2-1",
                verse: 5,
                quote: "Die Luft ging durch die Felder,",
                category: "form",
                label: "Parallelismus & sanfte Bewegung",
                explanation: "Die parallelen, ruhigen Hauptsätze (V. 5–7) beschreiben eine fast lautlose, harmonische Naturbewegung („sacht“, „leis“)."
            },
            {
                id: "mo2-2",
                verse: 7,
                quote: "rauschten leis die Wälder",
                category: "motiv",
                label: "Romantische Naturkulisse",
                explanation: "Felder, Ähren, rauschende Wälder und sternklare Nacht bilden den typischen beseelten Naturraum der Romantik."
            },
            {
                id: "mo3-1",
                verse: 9,
                quote: "meine Seele spannte",
                category: "stilmittel",
                label: "Metapher (Seelenflug) & Enjambement",
                explanation: "Die Seele erhält Flügel wie ein Vogel. Der Zeilensprung zu „Weit ihre Flügel aus“ lässt die Bewegung formal über das Versende hinaus ausschwingen (Entgrenzung)."
            },
            {
                id: "mo3-2",
                verse: 12,
                quote: "Als flöge sie nach Haus.",
                category: "motiv",
                label: "Heimweh & religiöse Entgrenzung",
                explanation: "Der abschließende Konjunktiv („Als flöge“) rahmt das Gedicht mit V. 1. „Nach Haus“ meint nicht nur irdische Heimat, sondern die ewige, göttliche Heimat der Seele."
            }
        ],
        analysis: {
            einleitung: "Joseph von Eichendorffs „Mondnacht“ (1837) gilt als Inbegriff romantischer Lyrik. Deutungshypothese: In der stillen Harmonie einer Mondnacht erfährt das lyrische Ich eine traumhafte Entgrenzung, in der sich die Seele nach ihrer ewigen Heimat sehnt.",
            form: "3 Strophen à 4 Verse, dreihebiger Jambus im Kreuzreim (abab) mit regelmäßigem Wechsel aus weiblicher und männlicher Kadenz. Das gleichmäßige, sanfte Versmaß und die weichen Vokale erzeugen eine ruhige, liedhafte Musikalität.",
            strophen: [
                { nr: "Str. 1", text: "Kosmische Vision im Konjunktiv: Himmel und Erde vereinen sich in einem stillen Kuss; die Erde träumt im Blütenschimmer." },
                { nr: "Str. 2", text: "Konkrete, friedliche Naturwahrnehmung im Indikativ: Wind, Ähren, Wälder und Sternenhimmel atmen vollkommene Ruhe." },
                { nr: "Str. 3", text: "Inneres Erleben des lyrischen Ichs: Die Seele breitet ihre Flügel aus und fliegt – wieder im Konjunktiv – ihrer ewigen Heimat entgegen." }
            ],
            epoche: "Vereint nahezu alle Kernmotive der Romantik: Nacht, Mond, Traum, Sehnsucht, beseelte Natur, Entgrenzung und die religiöse Vorstellung der Seele auf dem Weg „nach Haus“.",
            schluss: "Die dreistufige Bewegung vom Himmel (Str. 1) über die Erde (Str. 2) zur aufsteigenden Seele (Str. 3) bestätigt die Deutungshypothese als harmonisches Gegenbild zur Zerrissenheit in „Der irre Spielmann“."
        }
    },
    {
        id: "sehnsucht",
        title: "Sehnsucht",
        author: "Joseph von Eichendorff",
        year: "1834",
        epoch: "Romantik",
        badge: "Fernweh-Motiv",
        summary: "Nachts am Fenster stehend hört das lyrische Ich zwei wandernde Gesellen singen und wird von tiefem Fernweh nach geheimnisvollen, poetischen Landschaften ergriffen.",
        stanzas: [
            [
                "Es schienen so golden die Sterne,",
                "Am Fenster ich einsam stand",
                "Und hörte aus weiter Ferne",
                "Ein Posthorn im stillen Land.",
                "Das Herz mir im Leibe entbrennte,",
                "Da hab’ ich mir heimlich gedacht:",
                "Ach, wer da mitreisen könnte",
                "In der prächtigen Sommernacht!"
            ],
            [
                "Zwei junge Gesellen gingen",
                "Vorüber am Bergeshang,",
                "Ich hörte im Wandern sie singen",
                "Die stille Gegend entlang:",
                "Von schwindelnden Felsenschlüften,",
                "Wo die Wälder rauschen so sacht,",
                "Von Quellen, die von den Klüften",
                "Sich stürzen in die Waldesnacht."
            ],
            [
                "Sie sangen von Marmorbildern,",
                "Von Gärten, die überm Gestein",
                "In dämmernden Lauben verwildern,",
                "Palästen im Mondenschein,",
                "Wo die Mädchen am Fenster lauschen,",
                "Wann der Lauten Klang erwacht,",
                "Und die Brunnen verschlafen rauschen",
                "In der prächtigen Sommernacht."
            ]
        ],
        annotations: [
            {
                id: "se1-1",
                verse: 2,
                quote: "Am Fenster ich einsam stand",
                category: "motiv",
                label: "Schwellenmotiv (Fenster) & Inversion",
                explanation: "Das Fenster trennt den engen, einsamen Innenraum (Heimat/Alltag) von der lockenden, weiten Außenwelt. Die Inversion betont das „Fenster“."
            },
            {
                id: "se1-2",
                verse: 4,
                quote: "Ein Posthorn im stillen Land",
                category: "motiv",
                label: "Symbol des Aufbruchs & Fernwehs",
                explanation: "Das Posthorn kündigt Reisen und Ferne an – ein klassisches akustisches Signal der Romantik, das sofort Sehnsucht auslöst."
            },
            {
                id: "se1-3",
                verse: 5,
                quote: "Das Herz mir im Leibe entbrennte",
                category: "stilmittel",
                label: "Metapher (Feuer der Sehnsucht)",
                explanation: "Die innere Leidenschaft wird als plötzliches Entflammen verbildlicht."
            },
            {
                id: "se1-4",
                verse: 7,
                quote: "Ach, wer da mitreisen könnte",
                category: "form",
                label: "Ausruf & Konjunktiv (unerfüllter Wunsch)",
                explanation: "Der Stoßseufzer im Konjunktiv zeigt, dass das Ich selbst nicht aufbricht, sondern in der Sehnsucht verharrt."
            },
            {
                id: "se2-1",
                verse: 9,
                quote: "Zwei junge Gesellen gingen",
                category: "motiv",
                label: "Wandermotiv (positiv)",
                explanation: "Die singenden Gesellen verkörpern das freie, unbeschwerte Wandern in der Fremde – im Gegensatz zum einsamen Ich am Fenster."
            },
            {
                id: "se2-2",
                verse: 13,
                quote: "Von schwindelnden Felsenschlüften",
                category: "stilmittel",
                label: "Anapher („Von...“) & erhabene Natur",
                explanation: "Die Reihung („Von schwindelnden... / Von Quellen...“) entwirft eine wilde, geheimnisvolle, zugleich lockende Naturlandschaft."
            },
            {
                id: "se3-1",
                verse: 17,
                quote: "Marmorbildern",
                category: "motiv",
                label: "Italien- & Märchenmotiv",
                explanation: "Marmorbilder, verwilderte Gärten und Paläste im Mondschein verweisen auf das romantische Sehnsuchtsland Italien – poetisch, zeitlos und entrückt."
            },
            {
                id: "se3-2",
                verse: 23,
                quote: "Brunnen verschlafen rauschen",
                category: "stilmittel",
                label: "Personifikation & Klangmalerei",
                explanation: "Die „verschlafen rauschenden“ Brunnen schaffen eine träumerische Atmosphäre; die Wiederholung von V. 8 („In der prächtigen Sommernacht“) rahmt das Gedicht klangvoll."
            }
        ],
        analysis: {
            einleitung: "Joseph von Eichendorffs Gedicht „Sehnsucht“ (1834) ist ein Musterbeispiel für das romantische Fernweh. Deutungshypothese: Aus der einsamen Enge am Fenster heraus entzündet sich am Gesang vorbeiziehender Wanderer eine unstillbare Sehnsucht nach einer poetisch verklärten Ferne.",
            form: "3 Strophen à 8 Verse im Kreuzreim (ababcdcd). Dreihebiger, fließender Wechsel aus Jamben und Anapästen (wechselnd weibliche/männliche Kadenzen). Die wiederkehrende Schlusszeile „In der prächtigen Sommernacht“ (Str. 1 & 3) verstärkt den liedhaften Charakter.",
            strophen: [
                { nr: "Str. 1", text: "Ausgangssituation: Das einsame Ich am Fenster hört ein Posthorn und wünscht sich sehnlichst, in die Sommernacht hinauszureisen." },
                { nr: "Str. 2", text: "Zwei wandernde Gesellen ziehen vorbei und besingen wilde, geheimnisvolle Naturräume (Felsen, Wälder, Quellen)." },
                { nr: "Str. 3", text: "Der Gesang öffnet eine südlich-märchenhafte Traumwelt (Marmorbilder, Paläste, Lautenklang), in der sich Sehnsucht und Liebe vereinen." }
            ],
            epoche: "Klassische Hochromantik: Fenster als Schwelle, Posthorn, Wandergesellen, Italien-Sehnsucht, Nacht und Gesang. Im Vergleich zu „Der irre Spielmann“ bleibt die Ferne hier rein verheißungsvoll – allerdings auch unerreichbar.",
            schluss: "Die Deutungshypothese bestätigt sich: Die Sehnsucht selbst – nicht das tatsächliche Ankommen – bildet den Kern des romantischen Lebensgefühls."
        }
    },
    {
        id: "wuenschelrute",
        title: "Wünschelrute",
        author: "Joseph von Eichendorff",
        year: "1835 (ersch. 1838)",
        epoch: "Romantik",
        badge: "Poetologie",
        summary: "In vier Zeilen fasst Eichendorff das Dichtungsverständnis der Romantik zusammen: In allen Dingen ruht verborgene Poesie, die durch das rechte „Zauberwort“ geweckt wird.",
        stanzas: [
            [
                "Schläft ein Lied in allen Dingen,",
                "Die da träumen fort und fort,",
                "Und die Welt hebt an zu singen,",
                "Triffst du nur das Zauberwort."
            ]
        ],
        annotations: [
            {
                id: "w1-1",
                verse: 1,
                quote: "Schläft ein Lied in allen Dingen",
                category: "stilmittel",
                label: "Personifikation & Inversion",
                explanation: "Das vorangestellte Verb „Schläft“ betont den verborgenen, ruhenden Zustand der Poesie in der gesamten Welt. „Lied“ steht metaphorisch für Schönheit und tieferen Sinn."
            },
            {
                id: "w1-2",
                verse: 2,
                quote: "träumen fort und fort",
                category: "motiv",
                label: "Traummotiv & Wiederholung",
                explanation: "Die Natur und alle Dinge sind beseelt und träumen ununterbrochen – das Warten auf poetische Erweckung ist zeitlos."
            },
            {
                id: "w1-3",
                verse: 3,
                quote: "die Welt hebt an zu singen",
                category: "stilmittel",
                label: "Personifikation & Poetisierung",
                explanation: "Sobald die Poesie wirkt, wird die stumme Alltagswelt lebendig und musikalisch."
            },
            {
                id: "w1-4",
                verse: 4,
                quote: "Triffst du nur das Zauberwort.",
                category: "motiv",
                label: "Symbol („Zauberwort“)",
                explanation: "Das „Zauberwort“ meint die poetische Sprache des Dichters (wie die „Wünschelrute“ im Titel, die verborgene Quellen aufspürt). Die direkte Anrede („du“) bindet den Leser ein."
            }
        ],
        analysis: {
            einleitung: "Joseph von Eichendorffs Vierzeiler „Wünschelrute“ (1835/38) ist das berühmteste poetologische Kurzgedicht der deutschen Romantik. Deutungshypothese: Dichtung erschafft die Schönheit der Welt nicht künstlich, sondern macht eine bereits in allen Dingen schlummernde Harmonie hörbar.",
            form: "1 Strophe à 4 Verse, regelmäßiger vierhebiger Trochäus im Kreuzreim (abab), weibliche und männliche Kadenz im Wechsel. Die schlichte, spruchhafte Form verleiht der Aussage zeitlose Gültigkeit.",
            strophen: [
                { nr: "V. 1–2", text: "Zustand vor der Dichtung: In allen Dingen der Welt schlummert verborgen ein „Lied“." },
                { nr: "V. 3–4", text: "Wirkung der Poesie: Erst das treffende „Zauberwort“ des Dichters bringt die Welt zum Klingen." }
            ],
            epoche: "Verdichtet das früh- und hochromantische Programm der „Poetisierung der Welt“ (vgl. Novalis): Die Welt besitzt einen geheimnisvollen, musikalischen Sinn jenseits bloßer Nützlichkeit.",
            schluss: "Mit minimalem Umfang bestätigt der Vierzeiler die Deutungshypothese und eignet sich hervorragend als textexterner Bezug in jeder Romantik-Klausur."
        }
    },
    {
        id: "der-lindenbaum",
        title: "Der Lindenbaum",
        author: "Wilhelm Müller",
        year: "1823",
        epoch: "Spätromantik",
        badge: "Winterreise",
        summary: "Beim nächtlichen Vorbeiwandern am Lindenbaum vor dem Stadttor erinnert sich das lyrische Ich an verlorene Geborgenheit; das Rauschen des Baumes lockt zwischen Heimweh und Todessehnsucht.",
        stanzas: [
            [
                "Am Brunnen vor dem Tore",
                "Da steht ein Lindenbaum:",
                "Ich träumt' in seinem Schatten",
                "So manchen süßen Traum."
            ],
            [
                "Ich schnitt in seine Rinde",
                "So manches liebe Wort;",
                "Es zog in Freud' und Leide",
                "Zu ihm mich immer fort."
            ],
            [
                "Ich mußt' auch heute wandern",
                "Vorbei in tiefer Nacht,",
                "Da hab' ich noch im Dunkel",
                "Die Augen zugemacht."
            ],
            [
                "Und seine Zweige rauschten,",
                "Als riefen sie mir zu:",
                "Komm her zu mir, Geselle,",
                "Hier find'st du deine Ruh'!"
            ],
            [
                "Die kalten Winde bliesen",
                "Mir grad' ins Angesicht,",
                "Der Hut flog mir vom Kopfe,",
                "Ich wendete mich nicht."
            ],
            [
                "Nun bin ich manche Stunde",
                "Entfernt von jenem Ort,",
                "Und immer hör' ich's rauschen:",
                "Du fändest Ruhe dort!"
            ]
        ],
        annotations: [
            {
                id: "li1-1",
                verse: 2,
                quote: "ein Lindenbaum",
                category: "motiv",
                label: "Heimat- & Liebessymbol",
                explanation: "Die Linde am Stadttor (Schwelle zwischen Heimat und Fremde) symbolisiert traditionell Geborgenheit, Gemeinschaft und Liebeserinnerung."
            },
            {
                id: "li1-2",
                verse: 4,
                quote: "manchen süßen Traum",
                category: "form",
                label: "Tempuswechsel (Präteritum) & Idylle",
                explanation: "Das Präteritum markiert, dass Glück und Traum unwiderruflich der Vergangenheit angehören."
            },
            {
                id: "li3-1",
                verse: 9,
                quote: "mußt' auch heute wandern",
                category: "motiv",
                label: "Unfreiwilliges Wandern",
                explanation: "„Mußt'“ zeigt, dass das Wandern kein freier Aufbruch ist, sondern ein schmerzhafter Zwang (Abschied von der Heimat)."
            },
            {
                id: "li3-2",
                verse: 12,
                quote: "Die Augen zugemacht",
                category: "stilmittel",
                label: "Geste der Abwehr / Verdrängung",
                explanation: "Selbst im Dunkeln schließt der Wanderer die Augen, um nicht von schmerzhaften Erinnerungen überwältigt zu werden."
            },
            {
                id: "li4-1",
                verse: 15,
                quote: "Komm her zu mir, Geselle,",
                category: "stilmittel",
                label: "Personifikation & verführerischer Ruf",
                explanation: "Der Baum scheint das Ich direkt anzusprechen. Die versprochene „Ruh'“ (V. 16) ist doppeldeutig: Rückkehr in die Geborgenheit – oder Erlösung im Tod."
            },
            {
                id: "li5-1",
                verse: 20,
                quote: "Ich wendete mich nicht.",
                category: "form",
                label: "Parataxe & Entschlossenheit",
                explanation: "Die kurzen, harten Hauptsätze in Str. 5 spiegeln den eisigen Gegenwind und den verzweifelten Willen, nicht zurückzublicken."
            },
            {
                id: "li6-1",
                verse: 24,
                quote: "Du fändest Ruhe dort!",
                category: "form",
                label: "Präsens & Konjunktiv II",
                explanation: "In der Gegenwart („Nun bin ich...“) bleibt das Rauschen als innere Stimme präsent. Der Konjunktiv („fändest“) zeigt, dass die Ruhe unerreichbar bleibt."
            }
        ],
        analysis: {
            einleitung: "Wilhelm Müllers „Der Lindenbaum“ (1823, Nr. 5 der „Winterreise“) verbindet das romantische Heimatmotiv mit spätromantischer Desillusionierung. Deutungshypothese: Der Lindenbaum verkörpert den schmerzhaften Zwiespalt zwischen verlorener Heimat und lockender Todesruhe.",
            form: "6 Strophen à 4 Verse, dreihebiger Jambus, halber Kreuzreim (abcb – nur V. 2 und V. 4 reimen sich), weibliche und männliche Kadenzen im Wechsel. Die schlichte Volksliedform steht im wirkungsvollen Kontrast zur existenziellen Krise.",
            strophen: [
                { nr: "Str. 1–2", text: "Erinnerung an glückliche Vergangenheit: Träume, eingeritzte Liebesworte und Geborgenheit am Lindenbaum." },
                { nr: "Str. 3–4", text: "Nächtlicher Abschied: Das Ich verschließt die Augen, doch der Baum ruft es verführerisch zur „Ruh'“." },
                { nr: "Str. 5–6", text: "Weitergehen trotz eisigem Gegenwind – doch auch in der Ferne lässt die Sehnsucht nach Ruhe das Ich nicht los." }
            ],
            epoche: "Spätromantik: Typisch romantische Symbole (Linde, Brunnen, Traum, Rauschen) kippen ins Unheimliche und Verführerische (Todessehnsucht statt Heimatglück).",
            schluss: "Die Deutungshypothese bestätigt sich: Heimat ist nicht mehr real erreichbar, sondern wirkt nur noch als schmerzhafte Erinnerung und Todeslockung nach."
        }
    },
    {
        id: "abendstaendchen",
        title: "Abendständchen",
        author: "Clemens Brentano",
        year: "1802",
        epoch: "Hochromantik",
        badge: "Synästhesie",
        summary: "In der stillen Abendnacht verschmelzen Klänge, Licht und Gefühle zu einer schwebenden, musikalischen Stimmung voller Sehnsucht.",
        stanzas: [
            [
                "Hör, es klagt die Flöte wieder,",
                "Und die kühlen Brunnen rauschen.",
                "Golden wehn die Töne nieder,",
                "Stille, stille, laß uns lauschen!"
            ],
            [
                "Holdes Bitten, mild Verlangen,",
                "Wie es süß zum Herzen spricht!",
                "Durch die Nacht, die mich umfangen,",
                "Blickt zu mir der Töne Licht."
            ]
        ],
        annotations: [
            {
                id: "ab1-1",
                verse: 1,
                quote: "klagt die Flöte wieder",
                category: "stilmittel",
                label: "Personifikation & Imperativ („Hör“)",
                explanation: "Die Flöte erhält menschliche Gefühle („klagt“); der einleitende Imperativ zieht den Leser unmittelbar in das nächtliche Hörerlebnis hinein."
            },
            {
                id: "ab1-2",
                verse: 3,
                quote: "Golden wehn die Töne nieder",
                category: "stilmittel",
                label: "Synästhesie",
                explanation: "Farbe/Licht („golden“), Bewegung („wehn“) und Klang („Töne“) verschmelzen zu einem einzigen sinnlichen Eindruck – ein Markenzeichen der Romantik."
            },
            {
                id: "ab1-3",
                verse: 4,
                quote: "Stille, stille, laß uns lauschen!",
                category: "form",
                label: "Wiederholung & Alliteration",
                explanation: "Die Verdopplung „Stille, stille“ und die weichen L-Laute („laß uns lauschen“) machen die Ruhe klanglich spürbar."
            },
            {
                id: "ab2-1",
                verse: 7,
                quote: "die Nacht, die mich umfangen",
                category: "motiv",
                label: "Geborgene Nacht (Personifikation)",
                explanation: "Die Nacht umarmt das Ich schützend – im Gegensatz zur bedrohlichen Kälte in der Spätromantik."
            },
            {
                id: "ab2-2",
                verse: 8,
                quote: "der Töne Licht",
                category: "stilmittel",
                label: "Synästhesie & Klimax",
                explanation: "Der Schlussvers vereint Hören („Töne“) und Sehen („Licht“) zur vollkommenen Auflösung der Sinnesgrenzen."
            }
        ],
        analysis: {
            einleitung: "Clemens Brentanos „Abendständchen“ (1802) ist ein Schlüsselgedicht der Hochromantik. Deutungshypothese: Das Gedicht löst die Grenzen zwischen den Sinnen auf und verwandelt Sprache selbst in Musik, um eine traumhafte Stimmung der Sehnsucht zu erzeugen.",
            form: "2 Strophen à 4 Verse, vierhebiger Trochäus im Kreuzreim (abab), weibliche und männliche Kadenz im Wechsel. Reiche Klangfiguren (Alliterationen, Assonanzen, weiche Konsonanten) erzeugen hohe Sprachmusikalität.",
            strophen: [
                { nr: "Str. 1", text: "Äußere Sinneseindrücke: Flötenklang und Brunnenrauschen gehen in der Stille ineinander über." },
                { nr: "Str. 2", text: "Verinnerlichung: Die Töne berühren das Herz direkt und erscheinen in der umarmenden Nacht als „Licht“." }
            ],
            epoche: "Paradebeispiel der Hochromantik (Heidelberger Romantik): Musikalität der Sprache, Synästhesie, Abend-/Nachtmotiv und das Ideal der Einheit von Musik und Poesie.",
            schluss: "Die Deutungshypothese bestätigt sich: Inhaltlich passiert kaum „Handlung“ – die gesamte Wirkung entsteht durch Klang, Stimmung und Synästhesie."
        }
    },
    {
        id: "wenn-nicht-mehr-zahlen",
        title: "Wenn nicht mehr Zahlen und Figuren",
        author: "Novalis",
        year: "ca. 1800",
        epoch: "Frühromantik",
        badge: "Programmatik",
        summary: "Frühromantisches Manifest gegen den reinen Verstand der Aufklärung: Nur Poesie, Liebe und Märchen erschließen die tiefere Wahrheit der Welt.",
        stanzas: [
            [
                "Wenn nicht mehr Zahlen und Figuren",
                "Sind Schlüssel aller Kreaturen,",
                "Wenn die, so singen oder küssen,",
                "Mehr als die Tiefgelehrten wissen,",
                "Wenn sich die Welt ins freie Leben",
                "Und in die Welt wird zurückbegeben,",
                "Wenn dann sich wieder Licht und Schatten",
                "Zu echter Klarheit werden gatten,",
                "Und man in Märchen und Gedichten",
                "Erkennt die wahren Weltgeschichten,",
                "Dann fliegt vor einem geheimen Wort",
                "Das ganze verkehrte Wesen fort."
            ]
        ],
        annotations: [
            {
                id: "no1-1",
                verse: 1,
                quote: "Zahlen und Figuren",
                category: "motiv",
                label: "Aufklärungs- & Rationalismuskritik",
                explanation: "Mathematik und geometrische „Figuren“ stehen stellvertretend für eine rein verstandesmäßige, naturwissenschaftliche Welterklärung, die die Romantik als zu eng kritisiert."
            },
            {
                id: "no1-2",
                verse: 3,
                quote: "singen oder küssen",
                category: "stilmittel",
                label: "Antithese zu „Tiefgelehrten“ (V. 4)",
                explanation: "Kunst („singen“) und Liebe („küssen“) werden über trockene Gelehrsamkeit gestellt – Gefühl und Poesie liefern tiefere Erkenntnis."
            },
            {
                id: "no1-3",
                verse: 7,
                quote: "Licht und Schatten",
                category: "stilmittel",
                label: "Antithese & Versöhnung",
                explanation: "Gegensätze (Tag/Nacht, Vernunft/Gefühl) sollen nicht länger getrennt sein, sondern sich harmonisch verbinden („gatten“)."
            },
            {
                id: "no1-4",
                verse: 9,
                quote: "in Märchen und Gedichten",
                category: "motiv",
                label: "Poetisierung der Welt",
                explanation: "Märchen und Poesie gelten in der Frühromantik als die eigentliche Wahrheit („wahren Weltgeschichten“, V. 10)."
            },
            {
                id: "no1-5",
                verse: 11,
                quote: "Dann fliegt vor einem geheimen Wort",
                category: "form",
                label: "Syntaktische Auflösung (Wenn ... Dann)",
                explanation: "Nach vier anaphorischen „Wenn“-Bedingungen (Hypotaxe) löst das „Dann“ (V. 11) die Spannung auf: Ein einziges poetisches „geheimes Wort“ vertreibt die entzauberte Welt (vgl. Eichendorffs „Zauberwort“)."
            }
        ],
        analysis: {
            einleitung: "Das um 1800 entstandene Gedicht „Wenn nicht mehr Zahlen und Figuren“ von Novalis (geplant für den Roman „Heinrich von Ofterdingen“) formuliert das weltanschauliche Programm der Frühromantik. Deutungshypothese: Novalis entwirft die Utopie einer poetisierten Welt, die den bloßen Rationalismus überwindet.",
            form: "1 durchgehende Strophe aus 12 Versen im Paarreim (aabbccddeeff), überwiegend vierhebiger Jambus. Ein einziger großer Wenn-Dann-Satz (Hypotaxe mit Anapher „Wenn...“) baut über 10 Verse Spannung auf und entlädt sie im erlösenden Schlussreim.",
            strophen: [
                { nr: "V. 1–4", text: "Abkehr vom Rationalismus: Poesie und Liebe wissen mehr als reine Wissenschaft." },
                { nr: "V. 5–10", text: "Vision einer versöhnten Welt: Freiheit, Einheit von Licht und Schatten sowie Wahrheit im Märchen." },
                { nr: "V. 11–12", text: "Erlösung durch das „geheime Wort“: Die bloß mechanische, „verkehrte“ Welt verschwindet." }
            ],
            epoche: "Zentraler Programmtext der Frühromantik (Jenaer Romantik): Kritik an der Aufklärung, Idee der Universalpoesie und Erwartung eines neuen „Goldenen Zeitalters“.",
            schluss: "Die Deutungshypothese bestätigt sich vollständig. Der gesamte Satzbau inszeniert formal die sehnsüchtige Erwartung auf die poetische Erneuerung der Welt."
        }
    },
    {
        id: "die-loreley",
        title: "Die Loreley",
        author: "Heinrich Heine",
        year: "1824 (Buch der Lieder, 1827)",
        epoch: "Spätromantik / Übergang",
        badge: "Romantische Brechung",
        summary: "Aus einer unerklärlichen Traurigkeit heraus erzählt das lyrische Ich die Sage der verführerischen Loreley am Rhein, deren Gesang den Schiffer in den Untergang zieht.",
        stanzas: [
            [
                "Ich weiß nicht, was soll es bedeuten,",
                "Daß ich so traurig bin;",
                "Ein Märchen aus alten Zeiten,",
                "Das kommt mir nicht aus dem Sinn."
            ],
            [
                "Die Luft ist kühl und es dunkelt,",
                "Und ruhig fließt der Rhein;",
                "Der Gipfel des Berges funkelt",
                "Im Abendsonnenschein."
            ],
            [
                "Die schönste Jungfrau sitzet",
                "Dort oben wunderbar;",
                "Ihr goldnes Geschmeide blitzet,",
                "Sie kämmt ihr goldenes Haar."
            ],
            [
                "Sie kämmt es mit goldenem Kamme",
                "Und singt ein Lied dabei;",
                "Das hat eine wundersame,",
                "Gewaltige Melodei."
            ],
            [
                "Den Schiffer im kleinen Schiffe",
                "Ergreift es mit wildem Weh;",
                "Er schaut nicht die Felsenriffe,",
                "Er schaut nur hinauf in die Höh’."
            ],
            [
                "Ich glaube, die Wellen verschlingen",
                "Am Ende Schiffer und Kahn;",
                "Und das hat mit ihrem Singen",
                "Die Lore-Ley getan."
            ]
        ],
        annotations: [
            {
                id: "lo1-1",
                verse: 1,
                quote: "Ich weiß nicht, was soll es bedeuten,",
                category: "motiv",
                label: "Unerklärlicher Weltschmerz",
                explanation: "Das Gedicht beginnt nicht direkt mit der Sage, sondern mit einem modernen, reflektierenden Ich, das seine eigene Melancholie nicht mehr versteht."
            },
            {
                id: "lo2-1",
                verse: 6,
                quote: "ruhig fließt der Rhein",
                category: "motiv",
                label: "Rheinromantik & trügerische Idylle",
                explanation: "Abendstimmung, Bergesgipfel und ruhiger Fluss schaffen eine scheinbar friedliche Kulisse – ein scharfer Kontrast zum tödlichen Ende."
            },
            {
                id: "lo3-1",
                verse: 11,
                quote: "goldnes Geschmeide",
                category: "stilmittel",
                label: "Wiederholung („golden“) & Verführung",
                explanation: "Die dreifache Betonung des Goldes (V. 11, 12, 13) macht die überirdische, blendende Faszination der Figur sichtbar."
            },
            {
                id: "lo4-1",
                verse: 16,
                quote: "Gewaltige Melodei",
                category: "stilmittel",
                label: "Archaismus & Macht der Kunst",
                explanation: "Das altertümliche Wort „Melodei“ erzeugt Märchenton; zugleich zeigt „gewaltig“, dass romantische Schönheit und Musik hier zerstörerische Macht besitzen."
            },
            {
                id: "lo5-1",
                verse: 18,
                quote: "wildem Weh",
                category: "stilmittel",
                label: "Alliteration & Parallelismus (V. 19–20)",
                explanation: "Die Alliteration verstärkt die schmerzhafte Sehnsucht. Die parallelen Verse „Er schaut nicht... / Er schaut nur...“ zeigen die völlige Realitätsblindheit des Schiffers."
            },
            {
                id: "lo6-1",
                verse: 21,
                quote: "Ich glaube, die Wellen verschlingen",
                category: "form",
                label: "Nüchterne Distanzierung (Ironie)",
                explanation: "Das beiläufige „Ich glaube“ bricht den romantischen Zauber: Das Ich hält skeptisch Distanz zur eigenen Geschichte – typisch für Heines Spätromantik."
            }
        ],
        analysis: {
            einleitung: "Heinrich Heines „Die Loreley“ (1824) greift eine romantische Kunstsage (nach Clemens Brentano) auf, verleiht ihr aber eine späte, gebrochene Perspektive. Deutungshypothese: Heine zeigt die gefährliche, realitätsblinde Macht romantischer Verführung und distanziert sich zugleich durch einen skeptischen Rahmen.",
            form: "6 Strophen à 4 Verse im Kreuzreim (abab), dreihebiges gemischtes Metrum (Jamben und Anapäste), weibliche und männliche Kadenzen im Wechsel. Die eingängige Volksliedform tarnt die dahinterliegende Ernüchterung.",
            strophen: [
                { nr: "Str. 1", text: "Rahmen: Melancholie des lyrischen Ichs, ausgelöst durch ein altes Märchen." },
                { nr: "Str. 2–4", text: "Inszenierung der Rhein-Idylle und der goldglänzenden, singenden Jungfrau." },
                { nr: "Str. 5–6", text: "Verblendung und Untergang des Schiffers – abgeschlossen durch das distanzierte „Ich glaube...“." }
            ],
            epoche: "Übergang von der Spätromantik zum Vormärz: Alle romantischen Requisiten (Rhein, Abendrot, Lied, Märchen) sind da, doch die romantische Sehnsucht führt hier in den Untergang und wird vom Ich kritisch-ironisch gerahmt.",
            schluss: "Die Deutungshypothese bestätigt sich: „Die Loreley“ ist zugleich Höhepunkt und leise Verabschiedung der romantischen Lyrik."
        }
    }
];
