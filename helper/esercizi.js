  const exercises = [
    // --- RACCOGLIMENTO TOTALE ---
    {
      title: "1. Totale base: 6x² + 9x",
      type: "Raccoglimento Totale",
      hint: "Evidenzia con lo stesso colore tutti i fattori comuni a entrambi i termini (3 e x).",
      terms: [
        { op: "", tokens: [{t:"3", g:1}, {t:"·", dot:true}, {t:"2", g:0}, {t:"·", dot:true}, {t:"x", g:1}, {t:"·", dot:true}, {t:"x", g:0}] },
        { op: "+", tokens: [{t:"3", g:1}, {t:"·", dot:true}, {t:"3", g:0}, {t:"·", dot:true}, {t:"x", g:1}] }
      ],
      step1: '<span style="background:var(--c1);padding:2px 6px;border-radius:4px;">3x</span> · (2x + 3)',
      step2: '3x(2x + 3)'
    },
    {
      title: "2. Totale con l'1: 4a²b − 2ab",
      type: "Raccoglimento Totale",
      hint: "Attenzione al secondo termine: quando raccogli tutto, cosa rimane dentro la parentesi?",
      terms: [
        { op: "", tokens: [{t:"2", g:1}, {t:"·", dot:true}, {t:"2", g:0}, {t:"·", dot:true}, {t:"a", g:1}, {t:"·", dot:true}, {t:"a", g:0}, {t:"·", dot:true}, {t:"b", g:1}] },
        { op: "−", tokens: [{t:"2", g:1}, {t:"·", dot:true}, {t:"a", g:1}, {t:"·", dot:true}, {t:"b", g:1}, {t:"·", dot:true}, {t:"1", g:0}] }
      ],
      step1: '<span style="background:var(--c1);padding:2px 6px;border-radius:4px;">2ab</span> · (2a − 1)',
      step2: '2ab(2a − 1)'
    },
    {
      title: "3. Totale a 3 termini: 10x³ − 15x² + 5x",
      type: "Raccoglimento Totale",
      hint: "Il fattore comune deve essere presente in TUTTI e tre i termini.",
      terms: [
        { op: "", tokens: [{t:"5", g:1}, {t:"·", dot:true}, {t:"2", g:0}, {t:"·", dot:true}, {t:"x", g:1}, {t:"·", dot:true}, {t:"x²", g:0}] },
        { op: "−", tokens: [{t:"5", g:1}, {t:"·", dot:true}, {t:"3", g:0}, {t:"·", dot:true}, {t:"x", g:1}, {t:"·", dot:true}, {t:"x", g:0}] },
        { op: "+", tokens: [{t:"5", g:1}, {t:"·", dot:true}, {t:"x", g:1}, {t:"·", dot:true}, {t:"1", g:0}] }
      ],
      step1: '<span style="background:var(--c1);padding:2px 6px;border-radius:4px;">5x</span> · (2x² − 3x + 1)',
      step2: '5x(2x² − 3x + 1)'
    },
    {
      title: "4. Totale con più lettere: 12a³b² + 8a²b³ − 4a²b²",
      type: "Raccoglimento Totale",
      hint: "Scegli il MCD per i numeri (4) e l'esponente minimo per ciascuna lettera (a² e b²).",
      terms: [
        { op: "", tokens: [{t:"4", g:1}, {t:"·", dot:true}, {t:"3", g:0}, {t:"·", dot:true}, {t:"a²", g:1}, {t:"·", dot:true}, {t:"a", g:0}, {t:"·", dot:true}, {t:"b²", g:1}] },
        { op: "+", tokens: [{t:"4", g:1}, {t:"·", dot:true}, {t:"2", g:0}, {t:"·", dot:true}, {t:"a²", g:1}, {t:"·", dot:true}, {t:"b²", g:1}, {t:"·", dot:true}, {t:"b", g:0}] },
        { op: "−", tokens: [{t:"4", g:1}, {t:"·", dot:true}, {t:"a²", g:1}, {t:"·", dot:true}, {t:"b²", g:1}, {t:"·", dot:true}, {t:"1", g:0}] }
      ],
      step1: '<span style="background:var(--c1);padding:2px 6px;border-radius:4px;">4a²b²</span> · (3a + 2b − 1)',
      step2: '4a²b²(3a + 2b − 1)'
    },
    {
      title: "5. Totale di un binomio: x(a + b) + 2(a + b)",
      type: "Raccoglimento Totale (Polinomio)",
      hint: "A volte il fattore comune non è un monomio, ma un'intera parentesi!",
      terms: [
        { op: "", tokens: [{t:"x", g:0}, {t:"·", dot:true}, {t:"(a + b)", g:1}] },
        { op: "+", tokens: [{t:"2", g:0}, {t:"·", dot:true}, {t:"(a + b)", g:1}] }
      ],
      step1: '<span style="background:var(--c1);padding:2px 6px;border-radius:4px;">(a + b)</span> · (x + 2)',
      step2: '(a + b)(x + 2)'
    },

    // --- RACCOGLIMENTO PARZIALE ---
    {
      title: "6. Parziale base: ax + ay + bx + by",
      type: "Raccoglimento Parziale",
      hint: "Usa un colore per il fattore della prima coppia (a) e un colore diverso per quello della seconda (b).",
      terms: [
        { op: "", tokens: [{t:"a", g:1}, {t:"x", g:0}] },
        { op: "+", tokens: [{t:"a", g:1}, {t:"y", g:0}] },
        { op: "+", tokens: [{t:"b", g:2}, {t:"x", g:0}] },
        { op: "+", tokens: [{t:"b", g:2}, {t:"y", g:0}] }
      ],
      step1: '<span style="background:var(--c1);padding:2px 6px;border-radius:4px;">a</span><span style="background:var(--c3);padding:2px 6px;border-radius:4px;">(x + y)</span> + <span style="background:var(--c2);padding:2px 6px;border-radius:4px;">b</span><span style="background:var(--c3);padding:2px 6px;border-radius:4px;">(x + y)</span>',
      step2: '<span style="background:var(--c3);padding:2px 6px;border-radius:4px;">(x + y)</span>(a + b)'
    },
    {
      title: "7. Parziale con numeri: 3x + 3y + ax + ay",
      type: "Raccoglimento Parziale",
      hint: "Prima coppia: fattore 3. Seconda coppia: fattore a. Usa due colori diversi.",
      terms: [
        { op: "", tokens: [{t:"3", g:1}, {t:"x", g:0}] },
        { op: "+", tokens: [{t:"3", g:1}, {t:"y", g:0}] },
        { op: "+", tokens: [{t:"a", g:2}, {t:"x", g:0}] },
        { op: "+", tokens: [{t:"a", g:2}, {t:"y", g:0}] }
      ],
      step1: '<span style="background:var(--c1);padding:2px 6px;border-radius:4px;">3</span><span style="background:var(--c3);padding:2px 6px;border-radius:4px;">(x + y)</span> + <span style="background:var(--c2);padding:2px 6px;border-radius:4px;">a</span><span style="background:var(--c3);padding:2px 6px;border-radius:4px;">(x + y)</span>',
      step2: '<span style="background:var(--c3);padding:2px 6px;border-radius:4px;">(x + y)</span>(3 + a)'
    },
    {
      title: "8. Parziale con l'1: 2x³ − 6x² + x − 3",
      type: "Raccoglimento Parziale",
      hint: "Nella prima coppia raccogli 2x², nella seconda +1 per far comparire la stessa parentesi.",
      terms: [
        { op: "", tokens: [{t:"2x²", g:1}, {t:"·", dot:true}, {t:"x", g:0}] },
        { op: "−", tokens: [{t:"2x²", g:1}, {t:"·", dot:true}, {t:"3", g:0}] },
        { op: "+", tokens: [{t:"1", g:2}, {t:"·", dot:true}, {t:"x", g:0}] },
        { op: "−", tokens: [{t:"1", g:2}, {t:"·", dot:true}, {t:"3", g:0}] }
      ],
      step1: '<span style="background:var(--c1);padding:2px 6px;border-radius:4px;">2x²</span><span style="background:var(--c3);padding:2px 6px;border-radius:4px;">(x − 3)</span> + <span style="background:var(--c2);padding:2px 6px;border-radius:4px;">1</span><span style="background:var(--c3);padding:2px 6px;border-radius:4px;">(x − 3)</span>',
      step2: '<span style="background:var(--c3);padding:2px 6px;border-radius:4px;">(x − 3)</span>(2x² + 1)'
    },
    {
      title: "9. Parziale con segno meno: 6a − 6b − xa + xb",
      type: "Raccoglimento Parziale",
      hint: "Per avere (a − b) anche nella seconda coppia, raccogli −x!",
      terms: [
        { op: "", tokens: [{t:"6", g:1}, {t:"·", dot:true}, {t:"a", g:0}] },
        { op: "−", tokens: [{t:"6", g:1}, {t:"·", dot:true}, {t:"b", g:0}] },
        { op: "+", tokens: [{t:"(−x)", g:2}, {t:"·", dot:true}, {t:"a", g:0}] },
        { op: "−", tokens: [{t:"(−x)", g:2}, {t:"·", dot:true}, {t:"b", g:0}] }
      ],
      step1: '<span style="background:var(--c1);padding:2px 6px;border-radius:4px;">6</span><span style="background:var(--c3);padding:2px 6px;border-radius:4px;">(a − b)</span> − <span style="background:var(--c2);padding:2px 6px;border-radius:4px;">x</span><span style="background:var(--c3);padding:2px 6px;border-radius:4px;">(a − b)</span>',
      step2: '<span style="background:var(--c3);padding:2px 6px;border-radius:4px;">(a − b)</span>(6 − x)'
    },
    {
      title: "10. Parziale a 6 termini: ax + ay + az + bx + by + bz",
      type: "Raccoglimento Parziale",
      hint: "Qui ci sono due terne: evidenzia la a nella prima terna e la b nella seconda.",
      terms: [
        { op: "", tokens: [{t:"a", g:1}, {t:"x", g:0}] },
        { op: "+", tokens: [{t:"a", g:1}, {t:"y", g:0}] },
        { op: "+", tokens: [{t:"a", g:1}, {t:"z", g:0}] },
        { op: "+", tokens: [{t:"b", g:2}, {t:"x", g:0}] },
        { op: "+", tokens: [{t:"b", g:2}, {t:"y", g:0}] },
        { op: "+", tokens: [{t:"b", g:2}, {t:"z", g:0}] }
      ],
      step1: '<span style="background:var(--c1);padding:2px 6px;border-radius:4px;">a</span><span style="background:var(--c3);padding:2px 6px;border-radius:4px;">(x + y + z)</span> + <span style="background:var(--c2);padding:2px 6px;border-radius:4px;">b</span><span style="background:var(--c3);padding:2px 6px;border-radius:4px;">(x + y + z)</span>',
      step2: '<span style="background:var(--c3);padding:2px 6px;border-radius:4px;">(x + y + z)</span>(a + b)'
    }
  ];
