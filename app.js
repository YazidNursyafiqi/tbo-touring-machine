(function () {
  "use strict";

  /* ---------------------------------------------------------------------
     1. BILINGUAL DICTIONARY (INDONESIA & ENGLISH)
     --------------------------------------------------------------------- */
  const i18n = {
    id: {
      brandTitle: "Teori Bahasa & Otomata",
      brandIssue: "Yazid Nursyafiqi",
      navAll: "Semua Materi",
      navTM: "A. Turing Machine",
      navCFL: "B. Context-Free Language",
      navApp: "C. Pemanfaatan TBO",
      themeDark: "Gelap",
      themeLight: "Terang",
      heroEyebrow: "Fondasi Ilmu Komputer & Komputabilitas",
      heroHeadline: "Arsitektur <em>Bahasa Formal</em>, Mesin Abstrak, dan Batas Komputasi",
      heroDeck:
        "Eksplorasi terstruktur mata kuliah Teori Bahasa dan Otomata: mulai dari Mesin Turing beserta graf transisi keadaannya, perbedaan antara Decidable dan Recognizable, tata bahasa bebas konteks dengan Pushdown Automata, hingga penerapannya dalam rekayasa kompilator dan sistem modern.",
      tocLabel: "Indeks Bahasan",
      tocA1: "Definisi & Urgensi Turing Machine",
      tocA2: "Cara Kerja & State Transition Graph",
      tocA3: "Decidable vs. Recognizable",
      tocA4: "Turing Test (Imitation Game)",
      tocB1: "CFL & Hierarki Chomsky",
      tocB2: "Pushdown Automata & Graf Stack",
      tocC1: "Aplikasi Nyata TBO di Bidang TI",
      chapAMeta: "Komputabilitas & Mesin Universal",
      chapATitle: "Turing Machine (Mesin Turing)",
      chapASub:
        "Model matematis paling fundamental untuk mendefinisikan apa yang dimaksud dengan algoritma dan batas masalah yang dapat dipecahkan komputer.",
      margA1:
        "Dirumuskan jauh sebelum arsitektur von Neumann dibangun secara fisik untuk menjawab Entscheidungsproblem.",
      a1Title: "1. Apa itu Turing Machine & Mengapa Penting di Bidang TI?",
      a1P1:
        "<strong>Turing Machine (TM)</strong> adalah model komputasi matematis abstrak yang memanipulasi simbol pada sebuah pita memori tak terbatas berdasarkan tabel aturan transisi berhingga. Meskipun tampak sangat sederhana, mesin ini mampu mensimulasikan logika dari algoritma komputer modern mana pun.",
      a1Li1:
        "<strong>Tesis Church–Turing:</strong> Menetapkan standar universal bahwa setiap fungsi yang dapat dihitung secara algoritmik oleh manusia atau perangkat keras modern dapat dihitung oleh sebuah Turing Machine.",
      a1Li2:
        "<strong>Batas Kemampuan Komputer (Computability):</strong> Membuktikan secara matematis bahwa terdapat masalah yang tidak mungkin diselesaikan oleh program apa pun (<em>undecidable</em>), seperti <em>Halting Problem</em>.",
      a1Li3:
        "<strong>Fondasi Teori Kompleksitas:</strong> Menjadi tolok ukur analisis efisiensi waktu dan memori (kelas kompleksitas <code class='term'>P</code>, <code class='term'>NP</code>, <code class='term'>PSPACE</code>).",
      a1UtmTitle: "Catatan Tambahan: Universal Turing Machine (UTM) & Tesis Church–Turing",
      a1UtmBody:
        "Sebuah <strong>Universal Turing Machine (UTM)</strong> menerima encoding deskripsi mesin lain <code class='term'>⟨M⟩</code> beserta input <code class='term'>w</code> pada pitanya, lalu menyimulasikan jalannya <code class='term'>M</code> pada <code class='term'>w</code>. Konsep ini menjadi cikal bakal arsitektur <em>stored-program computer</em> (program tersimpan di memori yang sama dengan data). Sementara itu, <strong>Tesis Church–Turing</strong> menghubungkan ketegasan matematis Turing Machine dengan gagasan intuitif \"prosedur efektif/algoritmik\": apa pun yang bisa dihitung secara algoritmik dapat diproses oleh TM, sehingga batas TM dipandang sebagai batas komputasi algoritmik itu sendiri.",
      margA2:
        "Klik Step atau Auto Run untuk mengamati sinkronisasi antara node state pada graf transisi dan pergeseran head di pita.",
      a2Title: "2. Cara Kerja & Visualisasi State Transition Graph",
      a2P1:
        "Secara formal, Mesin Turing deterministik didefinisikan sebagai 7-tuple <code class='term'>M = (Q, Σ, Γ, δ, q₀, q_accept, q_reject)</code>. Pada setiap langkah komputasi, <em>read/write head</em> membaca simbol pada sel pita aktif, menulis simbol pengganti, menggeser posisi ke kiri (<code class='term'>L</code>) atau kanan (<code class='term'>R</code>), lalu berpindah ke <em>state</em> berikutnya.",
      tmLabTitle: "Laboratorium Graf Transisi & Pita Mesin Turing",
      tmLabSub: "Pengenal bahasa L = { aⁿbⁿ | n ≥ 1 } melalui penandaan X dan Y",
      a2CfgTitle: "Catatan Konfigurasi (Instantaneous Description) & Variasi TM",
      a2CfgBody:
        "Status sesaat TM dinyatakan sebagai konfigurasi <code class='term'>u q v</code> (isi pita kiri, <em>state</em> aktif <code class='term'>q</code>, dan simbol di bawah <em>head</em> beserta sisi kanannya). Meski <em>Non-deterministic Turing Machine</em> (NTM) dapat bercabang, NTM <strong>ekivalen</strong> dengan DTM dalam hal bahasa yang dikenali—hanya berbeda pada efisiensi waktu.",
      btnStep: "Step",
      btnAuto: "Auto Run",
      btnPause: "Jeda",
      btnReset: "Reset",
      btnRunAll: "Run All",
      margA3:
        "Setiap bahasa Decidable pasti Recognizable, tetapi tidak berlaku sebaliknya.",
      a3Title: "3. Perbedaan Output: Decidable vs. Recognizable (Recursively Enumerable)",
      a3P1:
        "Perbedaan mendasar antara kedua kelas bahasa ini terletak pada perilaku Mesin Turing ketika diberikan untai masukan yang bukan anggota bahasa (w ∉ L): apakah mesin dijamin berhenti menolak, atau berisiko terjebak dalam perulangan tanpa akhir (infinite loop).",
      thDim: "Dimensi Analisis",
      thDec: "Decidable (Recursive)",
      thRec: "Recognizable (Recursively Enumerable)",
      td1Title: "Jika Input Valid (w ∈ L)",
      td1Dec: "Mesin berhenti (halt) pada state Accept.",
      td1Rec: "Mesin berhenti (halt) pada state Accept.",
      td2Title: "Jika Input Tidak Valid (w ∉ L)",
      td2Dec: "Mesin dijamin berhenti pada state Reject.",
      td2Rec: "Mesin bisa berhenti di Reject ATAU berputar selamanya (loop).",
      td3Title: "Jaminan Total Halting",
      td3Dec: "Ya (selalu bertindak sebagai decider pada semua input).",
      td3Rec: "Tidak ada jaminan berhenti untuk input di luar bahasa.",
      td4Title: "Contoh Klasik",
      td4Dec: "Pengecekan keanggotaan CFG, keterhubungan graf, L = {aⁿbⁿ}.",
      td4Rec: "Halting Problem A_TM = {⟨M, w⟩ | M menerima w} (Recognizable tapi Undecidable).",
      a3HpTitle: "Ilustrasi Kasus: Halting Problem & Kelas Co-Recognizable",
      a3HpBody:
        "Pada <strong>Halting Problem</strong> (<code class='term'>HALT_TM = {⟨M, w⟩ | M berhenti pada w}</code>), kita bisa membuat mesin yang menyimulasikan <code class='term'>M</code> pada <code class='term'>w</code> dan menerima jika <code class='term'>M</code> berhenti—sehingga <code class='term'>HALT_TM</code> bersifat <strong>Recognizable</strong>. Namun tidak ada <em>decider</em> umum yang selalu berhenti dengan jawaban pasti ya/tidak untuk semua pasangan <code class='term'>⟨M, w⟩</code> (dibuktikan lewat argumen diagonalisasi). Bahasa yang komplemennya <code class='term'>L̄</code> bersifat <em>recognizable</em> disebut <strong>Co-Recognizable</strong>; teorema fundamental membuktikan bahwa suatu bahasa bersifat <strong>Decidable</strong> jika dan hanya jika bahasa tersebut sekaligus <em>Recognizable</em> dan <em>Co-Recognizable</em>.",
      margA4:
        "\"Can machines think?\" — diganti oleh Turing menjadi uji operasional berbasis percakapan teks.",
      a4Title: "4. Apa itu Turing Test?",
      a4P1:
        "Diperkenalkan oleh Alan Turing pada tahun 1950 melalui esai \"Computing Machinery and Intelligence\", Turing Test (awalnya disebut Imitation Game) adalah metode empiris untuk mengevaluasi apakah sebuah mesin mampu menunjukkan perilaku cerdas yang tidak dapat dibedakan dari manusia.",
      a4CalloutTitle: "Distingsi Konseptual: Turing Machine vs. Turing Test",
      a4CalloutBody:
        "Turing Machine (1936) adalah model matematis untuk memformalkan algoritma dan batas komputasi, sedangkan Turing Test (1950) adalah tolok ukur perilaku komunikasi dalam kecerdasan buatan.",
      a4Li1:
        "<strong>Argumen Chinese Room (John Searle):</strong> Menyoroti perbedaan antara <em>manipulasi simbol sintaktis</em> mengikuti aturan dan <em>pemahaman semantik</em> yang sesungguhnya.",
      a4Li2:
        "<strong>Konteks AI Modern:</strong> Kemampuan meniru gaya bahasa manusia dalam percakapan tidak otomatis menjamin konsistensi logika, verifikasi fakta, atau ketepatan komputasi matematis.",
      chapBMeta: "Hierarki Chomsky Type-2 & Stack",
      chapBTitle: "Context-Free Language (CFL)",
      chapBSub:
        "Tata bahasa bebas konteks yang menjadi tulang punggung sintaks bahasa pemrograman, struktur bersarang, dan mesin Pushdown Automata.",
      margB1:
        "Type-3 ⊂ Type-2 (CFL) ⊂ Type-1 ⊂ Type-0. Klik tiap level untuk membandingkan aturan produksi dan mesinnya.",
      b1Title: "1. Apa itu CFL & Relasinya dengan Klasifikasi Chomsky?",
      b1P1:
        "Context-Free Language (CFL) adalah kelas bahasa formal yang dihasilkan oleh Context-Free Grammar (CFG). Dalam Hierarki Chomsky, CFL menempati posisi Type-2: lebih ekspresif daripada Regular Language (Type-3) karena mendukung rekursi bersarang, namun lebih terstruktur dan efisien diuraikan dibandingkan Context-Sensitive (Type-1) maupun Unrestricted Grammar (Type-0).",
      margB2:
        "Aturan A → γ mengganti non-terminal A tanpa peduli tetangga kiri [...].",
      b2Title: "2. Mengapa CFL Dibutuhkan & Bagaimana CFG Bekerja",
      b2P1:
        "Finite Automata hanya memiliki memori state yang terbatas sehingga tidak mampu menghitung struktur bersarang dengan kedalaman arbitrer seperti tanda kurung seimbang ((())) atau blok kontrol bertingkat. CFL mengatasi hal ini melalui produksi rekursif.",
      b2P2:
        "CFG secara formal adalah 4-tuple G = (V, Σ, R, S) yang menurunkan simbol awal S menjadi untai terminal melalui Parse Tree.",
      b2NoteTitle: "Derivasi, Ambiguitas Grammar & Batas Ekspresivitas CFL",
      b2NoteBody:
        "Derivasi dapat dilakukan melalui Leftmost Derivation atau Rightmost Derivation, yang direpresentasikan dengan Parse Tree. Grammar bersifat Ambiguous jika satu untai memiliki lebih dari satu parse tree. Kompilator mengatur grammar untuk menghilangkan ambiguitas dan menetapkan prioritas operator. Bahasa { aⁿbⁿcⁿ | n ≥ 0 } bukan Context-Free Language.",
      margB3:
        "PDA = Finite State Control + unbounded LIFO Stack. Label transisi: input, pop → push.",
      b3Title: "3. Mesin Logika untuk CFL: Pushdown Automata (PDA) & Graf State",
      b3P1:
        "Pushdown Automaton (PDA) mengenali Context-Free Languages dengan menambahkan stack LIFO tak terbatas pada NFA. Setiap transisi membaca simbol input, memeriksa puncak stack, melakukan operasi Pop atau Push, lalu memperbarui state kontrol.",
      pdaLabTitle: "Simulator Pushdown Automata & Graf Transisi",
      pdaLabSub: "Notasi busur: (read_symbol, stack_pop → stack_push) untuk L = { aⁿbⁿ | n ≥ 1 }",
      b3NoteTitle: "Instantaneous Description (ID) & Pola Stack pada PDA",
      b3NoteBody:
        "Konfigurasi PDA ditulis sebagai (q, w, γ), dengan state q, sisa input w, dan isi stack γ. Stack LIFO dapat digunakan untuk mencocokkan tanda kurung seimbang dan palindrome genap dengan menebak titik tengah secara nondeterministik. PDA tidak dapat membandingkan tiga segmen independen yang tidak dibatasi.",
      margB4:
        "Pola produksi rekursif untuk ekspresi aritmetika dan delimiter berpasangan.",
      b4Title: "4. Contoh Context-Free Languages",
      thExLang: "Konstruksi Bahasa",
      thExRule: "Aturan Produksi CFG",
      thExAcc: "Untai Diterima",
      thExRej: "Untai Ditolak",
      ex1Name: "Tanda Kurung Seimbang",
      ex2Name: "Palindrome Terpusat",
      ex3Name: "Ekspresi Aritmetika",
      ex4Name: "Referensi Non-CFL",
      chapCMeta: "Rekayasa Perangkat Lunak & Sistem",
      chapCTitle: "Penerapan Bahasa Formal & Otomata",
      chapCSub:
        "Bagaimana teori otomata abstrak, tata bahasa formal, dan komputabilitas menjadi fondasi infrastruktur perangkat lunak modern.",
      margC1: "Dari mesin regex hingga verifikasi protokol terdistribusi.",
      c1Title: "Aplikasi Strategis di Bidang Teknologi Informasi",
      thAppDomain: "Domain Aplikasi",
      thAppTheory: "Landasan Teoretis",
      thAppImpact: "Dampak Rekayasa Praktis",
      app1Dom: "Kompilator & Interpreter",
      app1Imp:
        "Memecah kode sumber menjadi token melalui lexical scanner dan membangun Abstract Syntax Tree (AST) pada GCC, LLVM, V8, dan Roslyn.",
      app2Dom: "Format Data & DSL",
      app2Imp:
        "Mengurai struktur bersarang pada JSON, XML, HTML, kueri SQL, dan Domain-Specific Languages (DSL).",
      app3Dom: "Protokol & State Machine UI",
      app3Imp:
        "Memodelkan TCP handshake, alur transaksi finansial, dan mencegah state ilegal (deadlock) pada sistem kritikal.",
      app4Dom: "Analisis Statis & Keamanan",
      app4Imp:
        "Deteksi pola kerentanan kode (linter/SAST), firewall DPI, serta memahami batas analisis otomatis (Rice's Theorem).",
      c1NoteTitle: "Catatan Praktis: Alur Pipeline Bahasa, Batas Regex & Verifikasi Sistem",
      c1NoteBody:
        "<strong>1. Pipeline Kompilator:</strong> Kode sumber dipindai oleh <em>Lexer/Scanner</em> (berbasis DFA/ekspresi reguler) menjadi deretan token, lalu diurai oleh <em>Parser</em> (berbasis CFG/PDA seperti LL atau LR) menjadi <em>Parse Tree / AST</em> sebelum masuk ke analisis semantik, optimasi, dan pembangkitan kode.<br /><strong>2. Format Data & Batas Regex:</strong> Struktur bersarang seperti JSON, XML, dan ekspresi matematika memerlukan tata bahasa bebas konteks; ekspresi reguler murni (<em>Regular Languages</em>) cocok untuk pola leksikal tetapi tidak cukup untuk kedalaman kurung bersarang tak terbatas.<br /><strong>3. Protokol, DSL & Verifikasi:</strong> Mesin keadaan (<em>state machine</em>) membantu mencegah transisi ilegal pada protokol jaringan dan alur aplikasi, sementara <em>Rice's Theorem</em> mengingatkan bahwa sifat semantik non-trivial program secara umum tidak dapat diputuskan secara universal oleh alat analisis otomatis.",
      footerNote: "Teori Bahasa dan Otomata · Monograf Interaktif (HTML, CSS & Vanilla JavaScript)",
      backTop: "Kembali ke Atas ↑"
    },

    en: {
      brandTitle: "Automata & Formal Languages",
      brandIssue: "Yazid Nursyafiqi",
      navAll: "All Topics",
      navTM: "A. Turing Machine",
      navCFL: "B. Context-Free Language",
      navApp: "C. Applications",
      themeDark: "Dark",
      themeLight: "Light",
      heroEyebrow: "Foundations of Computer Science & Computability",
      heroHeadline: "Architecture of <em>Formal Languages</em>, Abstract Machines &amp; Limits of Computation",
      heroDeck:
        "A structured exploration of Automata Theory and Formal Languages: from Turing Machines and live state transition graphs, the boundary between Decidable and Recognizable languages, Context-Free Grammars with Pushdown Automata, to compiler engineering.",
      tocLabel: "Contents Index",
      tocA1: "Definition & Significance of Turing Machines",
      tocA2: "Mechanics & State Transition Graph",
      tocA3: "Decidable vs. Recognizable Languages",
      tocA4: "The Turing Test (Imitation Game)",
      tocB1: "CFL & The Chomsky Hierarchy",
      tocB2: "Pushdown Automata & Stack Graph",
      tocC1: "Real-World IT & Software Applications",
      chapAMeta: "Computability & Universal Machines",
      chapATitle: "Turing Machine",
      chapASub:
        "The foundational mathematical model defining algorithmic computation and the theoretical limits of what computers can solve.",
      margA1:
        "Formulated years before physical von Neumann hardware to resolve Hilbert's Entscheidungsproblem.",
      a1Title: "1. What is a Turing Machine & Why Does It Matter in IT?",
      a1P1:
        "A <strong>Turing Machine (TM)</strong> is an abstract mathematical model of computation that manipulates symbols on an infinite tape according to a finite table of transition rules. Despite its minimalism, it can simulate the logic of any modern computer algorithm.",
      a1Li1:
        "<strong>Church–Turing Thesis:</strong> Establishes that every effectively computable function can be computed by a Turing Machine.",
      a1Li2:
        "<strong>Limits of Computation:</strong> Proves mathematically that certain problems are fundamentally unsolvable by any algorithm (<em>undecidable</em>), notably the <em>Halting Problem</em>.",
      a1Li3:
        "<strong>Complexity Theory Foundation:</strong> Serves as the formal yardstick for time and space complexity classes (<code class='term'>P</code>, <code class='term'>NP</code>, <code class='term'>PSPACE</code>).",
      a1UtmTitle: "Supplementary Note: Universal Turing Machine (UTM) & Church–Turing Thesis",
      a1UtmBody:
        "A <strong>Universal Turing Machine (UTM)</strong> reads an encoded machine description <code class='term'>⟨M⟩</code> along with input <code class='term'>w</code> on its tape and simulates <code class='term'>M</code> running on <code class='term'>w</code>—laying the conceptual foundation for stored-program computers. Meanwhile, the <strong>Church–Turing Thesis</strong> links formal Turing computability with intuitive \"effective/algorithmic procedures\": anything algorithmically computable can be carried out by a TM, making TM limits the standard boundary of algorithmic computation.",
      margA2:
        "Click Step or Auto Run to observe real-time synchronization between the active graph node and tape head.",
      a2Title: "2. How It Works & State Transition Graph",
      a2P1:
        "Formally, a deterministic Turing Machine is a 7-tuple <code class='term'>M = (Q, Σ, Γ, δ, q₀, q_accept, q_reject)</code>. At each step, the read/write head scans the current cell, writes a symbol, moves left (<code class='term'>L</code>) or right (<code class='term'>R</code>), and transitions to a new state.",
      tmLabTitle: "Turing Machine State Graph & Tape Workbench",
      tmLabSub: "Recognizer for L = { aⁿbⁿ | n ≥ 1 } by pairing symbols into X and Y",
      a2CfgTitle: "Instantaneous Description (ID) & TM Variants Note",
      a2CfgBody:
        "A TM's momentary configuration is written as <code class='term'>u q v</code> (left tape contents, active state <code class='term'>q</code>, and current head symbol with right remainder). Although a <em>Non-deterministic Turing Machine</em> (NTM) can branch, NTM is <strong>language-equivalent</strong> to DTM—differing only in time complexity rather than computability power.",
      btnStep: "Step",
      btnAuto: "Auto Run",
      btnPause: "Pause",
      btnReset: "Reset",
      btnRunAll: "Run All",
      margA3:
        "Every Decidable language is Turing-Recognizable, though the converse does not hold.",
      a3Title: "3. Output Distinction: Decidable vs. Recognizable (Recursively Enumerable)",
      a3P1:
        "The core difference lies in how a Turing Machine behaves when given an input string outside the language (w ∉ L): whether it is guaranteed to halt and reject, or may loop forever.",
      thDim: "Analytical Dimension",
      thDec: "Decidable (Recursive)",
      thRec: "Recognizable (Recursively Enumerable)",
      td1Title: "On Valid Input (w ∈ L)",
      td1Dec: "Machine halts in the Accept state.",
      td1Rec: "Machine halts in the Accept state.",
      td2Title: "On Invalid Input (w ∉ L)",
      td2Dec: "Machine is guaranteed to halt in the Reject state.",
      td2Rec: "Machine may halt in Reject OR loop indefinitely.",
      td3Title: "Total Halting Guarantee",
      td3Dec: "Yes (acts as a total decider on all inputs).",
      td3Rec: "No halting guarantee for strings outside L.",
      td4Title: "Classic Examples",
      td4Dec: "CFG membership, graph connectivity, L = {aⁿbⁿ}.",
      td4Rec: "Halting Problem A_TM = {⟨M, w⟩ | M accepts w} (Recognizable yet Undecidable).",
      a3HpTitle: "Case Illustration: The Halting Problem & Co-Recognizable Class",
      a3HpBody:
        "For the Halting Problem (<code class='term'>HALT_TM = {⟨M, w⟩ | M halts on w}</code>), a machine can simulate <code class='term'>M</code> on <code class='term'>w</code> and accept if <code class='term'>M</code> halts—making <code class='term'>HALT_TM</code> <strong>Recognizable</strong>. However, no general decider can always halt with a definitive yes/no answer across all <code class='term'>⟨M, w⟩</code> pairs (proven via diagonalization). A language whose complement <code class='term'>L̄</code> is recognizable is called <strong>Co-Recognizable</strong>; a key theorem states a language is <strong>Decidable</strong> if and only if it is both <em>Recognizable</em> and <em>Co-Recognizable</em>.",
      margA4:
        "\"Can machines think?\" — reframed by Turing into an operational conversational test.",
      a4Title: "4. What is the Turing Test?",
      a4P1:
        "Proposed by Alan Turing in his 1950 paper \"Computing Machinery and Intelligence\", the Turing Test (originally the Imitation Game) evaluates whether a machine can exhibit conversational intelligence indistinguishable from a human.",
      a4CalloutTitle: "Conceptual Distinction: Turing Machine vs. Turing Test",
      a4CalloutBody:
        "A Turing Machine (1936) is a formal mathematical model of algorithms and computability, whereas the Turing Test (1950) is an empirical behavioral benchmark in Artificial Intelligence.",
      a4Li1:
        "<strong>Chinese Room Argument (John Searle):</strong> Highlights the distinction between syntactic symbol manipulation following rules and genuine semantic understanding.",
      a4Li2:
        "<strong>Modern AI Context:</strong> Fluent human-like conversation does not by itself guarantee logical consistency, factual grounding, or exact mathematical computation.",
      chapBMeta: "Chomsky Hierarchy Type-2 & Stack",
      chapBTitle: "Context-Free Language (CFL)",
      chapBSub:
        "Context-free grammars powering programming language syntax, nested structures, and Pushdown Automata.",
      margB1:
        "Type-3 ⊂ Type-2 (CFL) ⊂ Type-1 ⊂ Type-0. Select any tier to inspect its productions and automaton.",
      b1Title: "1. What is a CFL & Its Relation to the Chomsky Hierarchy?",
      b1P1:
        "A Context-Free Language (CFL) is generated by a Context-Free Grammar (CFG). Within the Chomsky Hierarchy, CFL occupies Type-2: more expressive than Regular Languages (Type-3) by enabling arbitrary nesting, while remaining efficiently parsable compared to Context-Sensitive (Type-1) and Unrestricted Grammars (Type-0).",
      margB2:
        "A production A → γ rewrites non-terminal A regardless of its surrounding context.",
      b2Title: "2. Why CFLs Are Needed & How CFGs Operate",
      b2P1:
        "Finite Automata possess only finite state memory and cannot count arbitrarily deep nested structures like balanced parentheses ((())) or nested control blocks. CFLs solve this via recursive productions.",
      b2P2:
        "A CFG is formally a 4-tuple G = (V, Σ, R, S) deriving strings from start symbol S into terminal strings represented by a Parse Tree.",
      b2NoteTitle: "Derivation, Grammar Ambiguity & CFL Expressiveness Limits",
      b2NoteBody:
        "Derivations can proceed as Leftmost Derivation or Rightmost Derivation, depicted via a Parse Tree. A grammar is Ambiguous when a string admits more than one parse tree. Compilers stratify grammars to remove ambiguity and encode operator precedence. Languages like { aⁿbⁿcⁿ | n ≥ 0 } are not context-free.",
      margB3:
        "PDA = Finite State Control + unbounded LIFO Stack. Edge labels: input, pop → push.",
      b3Title: "3. Logic Machine for CFL: Pushdown Automata (PDA) & State Graph",
      b3P1:
        "A Pushdown Automaton (PDA) recognizes Context-Free Languages by augmenting an NFA with an unbounded LIFO Stack. At each transition, it reads an input symbol, inspects the stack top, performs a Pop or Push, and updates its control state.",
      pdaLabTitle: "Pushdown Automata & Transition Graph Simulator",
      pdaLabSub: "Arc notation: (read_symbol, stack_pop → stack_push) for L = { aⁿbⁿ | n ≥ 1 }",
      b3NoteTitle: "Instantaneous Description (ID) & Stack Patterns in PDAs",
      b3NoteBody:
        "A PDA configuration (Instantaneous Description) is written as (q, w, γ) with state q, remaining input w, and stack contents γ. LIFO stacks naturally match balanced parentheses and even palindromes when non-deterministically guessing the midpoint. A PDA cannot compare three unconstrained independent segments.",
      margB4:
        "Recursive production patterns for arithmetic expressions and paired delimiters.",
      b4Title: "4. Examples of Context-Free Languages",
      thExLang: "Language Construct",
      thExRule: "CFG Production Rules",
      thExAcc: "Accepted Strings",
      thExRej: "Rejected Strings",
      ex1Name: "Balanced Parentheses",
      ex2Name: "Centered Palindrome",
      ex3Name: "Arithmetic Expressions",
      ex4Name: "Non-CFL Reference",
      chapCMeta: "Software & Systems Engineering",
      chapCTitle: "Applications of Formal Languages & Automata",
      chapCSub:
        "How abstract automata theory, formal grammars, and computability directly power modern software infrastructure.",
      margC1: "From regex engines to distributed protocol verification.",
      c1Title: "Strategic Applications in Information Technology",
      thAppDomain: "Application Domain",
      thAppTheory: "Theoretical Foundation",
      thAppImpact: "Practical Engineering Impact",
      app1Dom: "Compilers & Interpreters",
      app1Imp:
        "Tokenizes source code via lexical scanners and builds Abstract Syntax Trees (ASTs) in GCC, LLVM, V8, and Roslyn.",
      app2Dom: "Data Formats & DSLs",
      app2Imp:
        "Parses nested structures in JSON, XML, HTML, SQL queries, and custom Domain-Specific Languages (DSLs).",
      app3Dom: "Protocols & UI State Machines",
      app3Imp:
        "Models TCP handshakes, payment workflows, and prevents unreachable states or deadlocks via formal model checking.",
      app4Dom: "Static Analysis & Security",
      app4Imp:
        "Powers SAST linters, deep packet inspection firewalls, and defines automated verification bounds (Rice's Theorem).",
      c1NoteTitle: "Practical Notes: Language Pipeline, Regex Limits & System Verification",
      c1NoteBody:
        "<strong>1. Compiler Pipeline:</strong> Source code is scanned by a Lexer/Scanner (DFA / regular expressions) into tokens, then parsed by a Parser (CFG / PDA such as LL or LR) into a Parse Tree / AST prior to semantic analysis, optimization, and code generation.<br /><strong>2. Data Formats & Regex Limits:</strong> Nested structures such as JSON, XML, and arithmetic expressions require context-free grammars; pure regular expressions handle lexical patterns well but cannot track arbitrary nested delimiter depth.<br /><strong>3. Protocols, DSLs & Verification:</strong> Explicit state machines guard against illegal transitions in network protocols and application flows, while Rice's Theorem reminds engineers that non-trivial semantic properties of programs are generally undecidable by automated tools.",
      footerNote: "Automata & Formal Languages · Interactive Monograph (HTML, CSS & Vanilla JavaScript)",
      backTop: "Back to Top ↑"
    }
  };

  let currentLang = "en";

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = i18n[lang];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key]) el.innerHTML = dict[key];
    });

    document.getElementById("langIdBadge").classList.toggle("lang-active", lang === "id");
    document.getElementById("langEnBadge").classList.toggle("lang-active", lang === "en");

    updateThemeButtonLabel();
    renderChomskyTier(activeChomskyTier);
  }

  document.getElementById("langToggleBtn").addEventListener("click", () => {
    applyLanguage(currentLang === "id" ? "en" : "id");
  });

  /* ---------------------------------------------------------------------
     2. DARK / LIGHT MODE TOGGLE
     --------------------------------------------------------------------- */
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");

  function updateThemeButtonLabel() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    themeIcon.textContent = isDark ? "☀" : "☾";
    themeLabel.textContent = isDark ? i18n[currentLang].themeLight : i18n[currentLang].themeDark;
  }

  themeToggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    updateThemeButtonLabel();
  });

  /* ---------------------------------------------------------------------
     4. SCROLL REVEAL VIA INTERSECTION OBSERVER
     --------------------------------------------------------------------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  /* ---------------------------------------------------------------------
     5. INTERACTIVE CHOMSKY HIERARCHY EXPLORER
     --------------------------------------------------------------------- */
  const chomskyCatalog = {
    t0: {
      title: "Type-0 · Unrestricted Grammar",
      rule: "α → β   (α contains at least one non-terminal)",
      machine: "Turing Machine (TM)",
      idDesc: "Kelas tata bahasa paling umum tanpa pembatasan konteks maupun panjang. Mengenali seluruh bahasa Turing-recognizable (recursively enumerable).",
      enDesc: "Most general grammar class with no context or length restrictions. Generates all Turing-recognizable (recursively enumerable) languages."
    },
    t1: {
      title: "Type-1 · Context-Sensitive Grammar (CSG)",
      rule: "uAv → uγv   (|γ| ≥ 1)",
      machine: "Linear Bounded Automata (LBA)",
      idDesc: "Penggantian A bergantung pada konteks kiri u dan kanan v, dengan panjang untai tidak menyusut. Mampu mengenali bahasa seperti { aⁿbⁿcⁿ | n ≥ 1 }.",
      enDesc: "Rewriting A depends on surrounding context u and v, with non-contracting string length. Recognizes languages such as { aⁿbⁿcⁿ | n ≥ 1 }."
    },
    t2: {
      title: "Type-2 · Context-Free Grammar (CFG)",
      rule: "A → γ   (A ∈ V, γ ∈ (V ∪ Σ)*)",
      machine: "Pushdown Automata (PDA)",
      idDesc: "Sisi kiri produksi selalu satu variabel tunggal. Menjadi standar desain sintaks bahasa pemrograman, ekspresi matematika, dan format bersarang.",
      enDesc: "Left-hand side is always a single non-terminal. Standard foundation for programming language syntax, expressions, and nested formats."
    },
    t3: {
      title: "Type-3 · Regular Grammar",
      rule: "A → aB | a   (Right-Linear)",
      machine: "Deterministic / Non-Deterministic Finite Automata (DFA/NFA)",
      idDesc: "Kelas paling terbatas dan paling cepat diproses. Digunakan pada analisis leksikal (tokenizer) dan mesin pencocokan ekspresi reguler.",
      enDesc: "Most restricted and fastest-parsed class. Powers lexical analysis (tokenizers) and regular expression pattern matching."
    }
  };

  let activeChomskyTier = "t2";
  const chomskyBtns = Array.from(document.querySelectorAll(".c-tier-btn"));
  const chomskyReaderBox = document.getElementById("chomskyReaderBox");

  function renderChomskyTier(tierKey) {
    activeChomskyTier = tierKey;
    if (!chomskyReaderBox) return;

    const item = chomskyCatalog[tierKey];
    chomskyBtns.forEach((b) => b.classList.toggle("active", b.dataset.tier === tierKey));

    chomskyReaderBox.innerHTML = `
      <div style="font-family:var(--font-mono); font-size:0.7rem; text-transform:uppercase; letter-spacing:0.08em; color:var(--accent-teal); font-weight:700;">
        ${currentLang === "id" ? "Spesifikasi Formal" : "Formal Specification"}
      </div>
      <h4 style="font-family:var(--font-serif); margin:0.25rem 0 0.6rem; font-size:1.12rem;">${item.title}</h4>
      <div class="notation-strip" style="margin:0.5rem 0; padding:0.65rem 0.85rem; font-size:0.79rem;">
        <span class="nt-t">Rule:</span> ${item.rule}<br />
        <span class="nt-v">Automaton:</span> ${item.machine}
      </div>
      <p style="margin:0.5rem 0 0; font-size:0.9rem; color:var(--ink-secondary);">
        ${currentLang === "id" ? item.idDesc : item.enDesc}
      </p>
    `;
  }

  chomskyBtns.forEach((btn) => {
    btn.addEventListener("click", () => renderChomskyTier(btn.dataset.tier));
  });
  renderChomskyTier("t2");

  if (document.getElementById("tmPresetSelect")) {
    /* ---------------------------------------------------------------------
       6. INTERACTIVE TURING MACHINE + SVG STATE TRANSITION GRAPH
       Language: L = { a^n b^n | n >= 1 }
       --------------------------------------------------------------------- */
    const BLANK = "⊔";
    const tmPresetSelect = document.getElementById("tmPresetSelect");
    const tmCustomInput = document.getElementById("tmCustomInput");
    const tmStepBtn = document.getElementById("tmStepBtn");
    const tmAutoBtn = document.getElementById("tmAutoBtn");
    const tmResetBtn = document.getElementById("tmResetBtn");
    const tmTapeStrip = document.getElementById("tmTapeStrip");
    const tmCurState = document.getElementById("tmCurState");
    const tmCurHead = document.getElementById("tmCurHead");
    const tmCurSteps = document.getElementById("tmCurSteps");
    const tmCurStatus = document.getElementById("tmCurStatus");
    const tmConsoleLog = document.getElementById("tmConsoleLog");

    const tmAllNodeIds = ["q0", "q1", "q2", "q3", "q_accept", "q_reject"];
    const tmAllEdgeIds = [
      "q0-q1", "q1-loop", "q1-q2", "q2-loop", "q2-q0", "q0-q3", "q3-loop", "q3-acc", "rej"
    ];

    let tm = {
      tape: [],
      head: 0,
      state: "q0",
      steps: 0,
      status: "RUNNING",
      activeEdge: null,
      timer: null
    };

    function stopTmTimer() {
      if (tm.timer) {
        clearInterval(tm.timer);
        tm.timer = null;
      }
      tmAutoBtn.textContent = i18n[currentLang].btnAuto;
    }

    function highlightTmGraph(activeNode, activeEdge, outcome) {
      tmAllNodeIds.forEach((nid) => {
        const el = document.getElementById(`tm-node-${nid}`);
        if (!el) return;

        el.classList.remove("is-current", "is-accepted", "is-rejected");

        if (nid === activeNode) {
          if (outcome === "ACCEPTED") el.classList.add("is-accepted");
          else if (outcome === "REJECTED") el.classList.add("is-rejected");
          else el.classList.add("is-current");
        }
      });

      tmAllEdgeIds.forEach((eid) => {
        const edge = document.getElementById(`tm-edge-${eid}`);
        const lbl = document.getElementById(`tm-lbl-${eid}`);
        const isAct = eid === activeEdge;

        if (edge) {
          edge.classList.toggle("is-active", isAct);
          edge.setAttribute("marker-end", isAct ? "url(#arrow-tm-active)" : "url(#arrow-tm)");
        }

        if (lbl) lbl.classList.toggle("is-active", isAct);
      });
    }

    function renderTm() {
      tmTapeStrip.innerHTML = "";

      tm.tape.forEach((sym, i) => {
        const cell = document.createElement("div");
        const isHead = i === tm.head;

        cell.className = `t-cell${isHead ? " head" : ""}`;
        cell.innerHTML = `
          <span class="sym">${sym}</span>
          <span class="idx">${i}</span>
          ${isHead ? '<span class="ptr">▲</span>' : ""}
        `;

        tmTapeStrip.appendChild(cell);
      });

      tmCurState.textContent = tm.state;
      tmCurHead.textContent = String(tm.head);
      tmCurSteps.textContent = String(tm.steps);

      tmCurStatus.classList.remove("status-ok", "status-err");

      if (tm.status === "ACCEPTED") {
        tmCurStatus.textContent = "HALT: ACCEPT";
        tmCurStatus.classList.add("status-ok");
      } else if (tm.status === "REJECTED") {
        tmCurStatus.textContent = "HALT: REJECT";
        tmCurStatus.classList.add("status-err");
      } else {
        tmCurStatus.textContent = "RUNNING";
      }

      const halted = tm.status !== "RUNNING";
      tmStepBtn.disabled = halted;
      tmAutoBtn.disabled = halted;

      highlightTmGraph(tm.state, tm.activeEdge, tm.status);
    }

    function initTm() {
      stopTmTimer();

      const raw = (tmCustomInput.value || "").trim().toLowerCase();
      const chars = raw.length ? raw.split("") : [BLANK];

      tm = {
        tape: [...chars, BLANK],
        head: 0,
        state: "q0",
        steps: 0,
        status: "RUNNING",
        activeEdge: null,
        timer: null
      };

      tmConsoleLog.textContent = `Init TM: tape = [${tm.tape.join(" ")}], start state = q₀.`;
      renderTm();
    }

    function stepTm() {
      if (tm.status !== "RUNNING") {
        stopTmTimer();
        return;
      }

      if (tm.head >= tm.tape.length) tm.tape.push(BLANK);

      const sym = tm.tape[tm.head];
      let nextState = "q_reject";
      let write = sym;
      let dir = "R";
      let edge = "rej";
      let note = "";

      if (tm.state === "q0") {
        if (sym === "a") {
          write = "X";
          dir = "R";
          nextState = "q1";
          edge = "q0-q1";
          note = "δ(q₀, a) = (q₁, X, R)";
        } else if (sym === "Y") {
          write = "Y";
          dir = "R";
          nextState = "q3";
          edge = "q0-q3";
          note = "δ(q₀, Y) = (q₃, Y, R)";
        } else {
          note = `δ(q₀, ${sym}) → Reject`;
        }
      } else if (tm.state === "q1") {
        if (sym === "a" || sym === "Y") {
          write = sym;
          dir = "R";
          nextState = "q1";
          edge = "q1-loop";
          note = `δ(q₁, ${sym}) = (q₁, ${sym}, R)`;
        } else if (sym === "b") {
          write = "Y";
          dir = "L";
          nextState = "q2";
          edge = "q1-q2";
          note = "δ(q₁, b) = (q₂, Y, L)";
        } else {
          note = `δ(q₁, ${sym}) → Reject (missing 'b')`;
        }
      } else if (tm.state === "q2") {
        if (sym === "a" || sym === "Y") {
          write = sym;
          dir = "L";
          nextState = "q2";
          edge = "q2-loop";
          note = `δ(q₂, ${sym}) = (q₂, ${sym}, L)`;
        } else if (sym === "X") {
          write = "X";
          dir = "R";
          nextState = "q0";
          edge = "q2-q0";
          note = "δ(q₂, X) = (q₀, X, R)";
        } else {
          note = `δ(q₂, ${sym}) → Reject`;
        }
      } else if (tm.state === "q3") {
        if (sym === "Y") {
          write = "Y";
          dir = "R";
          nextState = "q3";
          edge = "q3-loop";
          note = `δ(q₃, ${sym}) = (q₃, ${sym}, R)`;
        } else if (sym === BLANK) {
          write = BLANK;
          dir = "R";
          nextState = "q_accept";
          edge = "q3-acc";
          note = "δ(q₃, ⊔) = (q_accept, ⊔, R) → ACCEPTED!";
        } else {
          note = `δ(q₃, ${sym}) → Reject (trailing symbol)`;
        }
      }

      tm.tape[tm.head] = write;
      tm.state = nextState;
      tm.activeEdge = edge;
      tm.steps += 1;

      if (dir === "R") tm.head += 1;
      else if (dir === "L" && tm.head > 0) tm.head -= 1;

      if (nextState === "q_accept") {
        tm.status = "ACCEPTED";
        stopTmTimer();
      } else if (nextState === "q_reject") {
        tm.status = "REJECTED";
        stopTmTimer();
      }

      tmConsoleLog.innerHTML += `\n[${tm.steps}] ${note}`;
      tmConsoleLog.scrollTop = tmConsoleLog.scrollHeight;

      renderTm();
    }

    tmPresetSelect.addEventListener("change", () => {
      tmCustomInput.value = tmPresetSelect.value;
      initTm();
    });

    tmCustomInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") initTm();
    });

    tmStepBtn.addEventListener("click", stepTm);
    tmResetBtn.addEventListener("click", initTm);

    tmAutoBtn.addEventListener("click", () => {
      if (tm.status !== "RUNNING") return;

      if (tm.timer) {
        stopTmTimer();
      } else {
        tmAutoBtn.textContent = i18n[currentLang].btnPause;

        tm.timer = setInterval(() => {
          if (tm.status !== "RUNNING") stopTmTimer();
          else stepTm();
        }, 560);
      }
    });

    initTm();
  }

  if (document.getElementById("pdaPresetSelect")) {
    /* ---------------------------------------------------------------------
       7. INTERACTIVE PUSHDOWN AUTOMATA (PDA) + SVG GRAPH + LIFO STACK
       Language: L = { a^n b^n | n >= 1 }
       --------------------------------------------------------------------- */
    const pdaPresetSelect = document.getElementById("pdaPresetSelect");
    const pdaCustomInput = document.getElementById("pdaCustomInput");
    const pdaStepBtn = document.getElementById("pdaStepBtn");
    const pdaRunBtn = document.getElementById("pdaRunBtn");
    const pdaResetBtn = document.getElementById("pdaResetBtn");
    const pdaTokensStrip = document.getElementById("pdaTokensStrip");
    const pdaStackWell = document.getElementById("pdaStackWell");
    const pdaCurState = document.getElementById("pdaCurState");
    const pdaCurStatus = document.getElementById("pdaCurStatus");
    const pdaConsoleLog = document.getElementById("pdaConsoleLog");

    const pdaNodeIds = ["q0", "q1", "q2", "q3"];
    const pdaEdgeIds = ["0-1", "1-loop", "1-2", "2-loop", "2-3"];

    let pda = {
      tokens: [],
      idx: 0,
      stack: [],
      state: "q0",
      status: "READY",
      activeEdge: null
    };

    function highlightPdaGraph(activeNode, activeEdge, status) {
      pdaNodeIds.forEach((nid) => {
        const el = document.getElementById(`pda-node-${nid}`);
        if (!el) return;

        el.classList.remove("is-current-teal", "is-accepted", "is-rejected");

        if (nid === activeNode) {
          if (status === "ACCEPTED") el.classList.add("is-accepted");
          else if (status === "REJECTED") el.classList.add("is-rejected");
          else el.classList.add("is-current-teal");
        }
      });

      pdaEdgeIds.forEach((eid) => {
        const edge = document.getElementById(`pda-edge-${eid}`);
        const lbl = document.getElementById(`pda-lbl-${eid}`);
        const isAct = eid === activeEdge;

        if (edge) {
          edge.classList.toggle("is-active-teal", isAct);
          edge.setAttribute("marker-end", isAct ? "url(#arrow-pda-active)" : "url(#arrow-pda)");
        }

        if (lbl) lbl.classList.toggle("is-active-teal", isAct);
      });
    }

    function renderPda() {
      pdaTokensStrip.innerHTML = "";

      if (pda.tokens.length === 0) {
        pdaTokensStrip.innerHTML = `<span class="mono" style="font-size:0.82rem; color:var(--ink-muted);">ε</span>`;
      } else {
        pda.tokens.forEach((tok, i) => {
          const box = document.createElement("div");
          let cls = "p-tok";

          if (pda.status === "READY" && i === pda.idx) cls += " cur";
          else if (i < pda.idx) cls += " done";

          box.className = cls;
          box.textContent = tok;
          pdaTokensStrip.appendChild(box);
        });
      }

      pdaStackWell.innerHTML = "";

      pda.stack.forEach((item, i) => {
        const slot = document.createElement("div");
        const isTop = i === pda.stack.length - 1;

        slot.className = `stack-slot${isTop ? " top" : ""}`;
        slot.textContent = isTop ? `${item} · TOP` : item;

        pdaStackWell.appendChild(slot);
      });

      pdaCurState.textContent = pda.state;
      pdaCurStatus.classList.remove("status-ok", "status-err");

      if (pda.status === "ACCEPTED") {
        pdaCurStatus.textContent = "ACCEPTED";
        pdaCurStatus.classList.add("status-ok");
      } else if (pda.status === "REJECTED") {
        pdaCurStatus.textContent = "REJECTED";
        pdaCurStatus.classList.add("status-err");
      } else {
        pdaCurStatus.textContent = "READY";
      }

      const halted = pda.status !== "READY";
      pdaStepBtn.disabled = halted;
      pdaRunBtn.disabled = halted;

      highlightPdaGraph(pda.state, pda.activeEdge, pda.status);
    }

    function initPda() {
      const raw = (pdaCustomInput.value || "").trim().toLowerCase();

      pda = {
        tokens: raw.split("").filter(Boolean),
        idx: 0,
        stack: [],
        state: "q0",
        status: "READY",
        activeEdge: null
      };

      pdaConsoleLog.textContent = `Init PDA: input = "${pda.tokens.join("") || "ε"}", state = q₀.`;
      renderPda();
    }

    function stepPda() {
      if (pda.status !== "READY") return;

      // Initial ε-transition: q0 -> q1, push Z0
      if (pda.state === "q0") {
        pda.stack.push("Z₀");
        pda.state = "q1";
        pda.activeEdge = "0-1";
        pdaConsoleLog.innerHTML += `\nδ(q₀, ε, ε) = (q₁, Z₀) → inisialisasi dasar stack Z₀.`;
        renderPda();
        return;
      }

      // If input is exhausted
      if (pda.idx >= pda.tokens.length) {
        const top = pda.stack[pda.stack.length - 1];

        if (pda.state === "q2" && top === "Z₀") {
          pda.state = "q3";
          pda.status = "ACCEPTED";
          pda.activeEdge = "2-3";
          pdaConsoleLog.innerHTML += `\nδ(q₂, ε, Z₀) = (q₃, Z₀) → Stack kembali ke Z₀. ACCEPTED!`;
        } else {
          pda.status = "REJECTED";
          pda.activeEdge = null;
          pdaConsoleLog.innerHTML += `\nInput habis pada state ${pda.state} dengan stack top = ${top} → REJECTED.`;
        }

        renderPda();
        return;
      }

      const sym = pda.tokens[pda.idx];
      const top = pda.stack[pda.stack.length - 1];

      if (pda.state === "q1") {
        if (sym === "a") {
          pda.stack.push("A");
          pda.idx += 1;
          pda.activeEdge = "1-loop";
          pdaConsoleLog.innerHTML += `\nδ(q₁, a, ε) = (q₁, A) → PUSH 'A'.`;
        } else if (sym === "b" && top === "A") {
          pda.stack.pop();
          pda.idx += 1;
          pda.state = "q2";
          pda.activeEdge = "1-2";
          pdaConsoleLog.innerHTML += `\nδ(q₁, b, A) = (q₂, ε) → POP 'A' & pindah ke q₂.`;
        } else {
          pda.status = "REJECTED";
          pda.activeEdge = null;
          pdaConsoleLog.innerHTML += `\nGagal pada q₁: baca '${sym}', stack top '${top}' → REJECTED.`;
        }
      } else if (pda.state === "q2") {
        if (sym === "b" && top === "A") {
          pda.stack.pop();
          pda.idx += 1;
          pda.activeEdge = "2-loop";
          pdaConsoleLog.innerHTML += `\nδ(q₂, b, A) = (q₂, ε) → POP 'A'.`;
        } else {
          pda.status = "REJECTED";
          pda.activeEdge = null;
          pdaConsoleLog.innerHTML += `\nGagal pada q₂: baca '${sym}', stack top '${top}' → REJECTED.`;
        }
      }

      pdaConsoleLog.scrollTop = pdaConsoleLog.scrollHeight;
      renderPda();
    }

    pdaPresetSelect.addEventListener("change", () => {
      pdaCustomInput.value = pdaPresetSelect.value;
      initPda();
    });

    pdaCustomInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") initPda();
    });

    pdaStepBtn.addEventListener("click", stepPda);
    pdaResetBtn.addEventListener("click", initPda);

    pdaRunBtn.addEventListener("click", () => {
      let safety = 0;

      while (pda.status === "READY" && safety < 50) {
        stepPda();
        safety += 1;
      }
    });

    initPda();
  }

  if (document.getElementById("pipelineDetail")) {
    /* ---------------------------------------------------------------------
       8. INTERACTIVE ADDITIONS: COMPILER PIPELINE, IDENTIFIER DFA, FSM
       --------------------------------------------------------------------- */
    const pipeDescriptions = [
      [
        "Source code",
        "A programmer writes a program in a high-level language. The compiler receives a raw sequence of characters as input."
      ],
      [
        "Lexical analysis / Lexer",
        "The lexer groups characters into tokens such as identifiers, keywords, numbers, and operators. Token patterns are commonly described with regular expressions and implemented using DFA/NFA."
      ],
      [
        "Syntax analysis / Parser",
        "The parser checks whether the token sequence follows the language grammar. CFGs and parsing strategies such as LL/LR provide the basis for building a parse tree or Abstract Syntax Tree (AST)."
      ],
      [
        "Semantic analysis",
        "This stage checks meaning and consistency: variable declarations, scope, data types, and language rules. Syntactically correct code is not necessarily semantically correct."
      ],
      [
        "Intermediate representation / output",
        "An intermediate representation (IR) can be optimized and then translated into target code. This stage turns the results of earlier analysis into an executable program."
      ]
    ];

    const pipelineButtons = document.querySelectorAll(".pipeline-step");
    const pipelineDetail = document.getElementById("pipelineDetail");

    pipelineButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const index = Number(button.dataset.pipe);

        pipelineButtons.forEach((item) => {
          item.classList.toggle("active", item === button);
        });

        pipelineDetail.innerHTML =
          `<strong>${pipeDescriptions[index][0]}</strong><br>${pipeDescriptions[index][1]}`;
      });
    });

    const identifierInput = document.getElementById("identifierInput");
    const identifierResult = document.getElementById("identifierResult");
    const identifierStates = document.getElementById("identifierStates");

    function testIdentifier() {
      const value = identifierInput.value;
      const valid = /^[A-Za-z_][A-Za-z0-9_]*$/.test(value);
      const empty = value.length === 0;

      identifierResult.className = `demo-result ${valid ? "good" : "bad"}`;

      identifierResult.textContent = empty
        ? "The input is empty. Enter at least one character."
        : valid
          ? `ACCEPTED — “${value}” matches the simple identifier pattern.`
          : `REJECTED — “${value}” does not match. The first character must be a letter or _, followed only by letters, digits, or _.`;

      identifierStates.innerHTML = `
        <span class="state-chip">q₀ · awal</span>
        <span class="state-chip ${value.length ? "current" : ""}">q₁ · membaca karakter</span>
        <span class="state-chip ${valid ? "current" : ""}">qᶠ · ${valid ? "diterima" : "belum tercapai"}</span>
      `;
    }

    document.getElementById("checkIdentifier").addEventListener("click", testIdentifier);

    document.getElementById("resetIdentifier").addEventListener("click", () => {
      identifierInput.value = "nilai_total7";
      identifierResult.className = "demo-result";
      identifierResult.textContent = "Example restored. Select “Test Identifier” to check it.";

      identifierStates.innerHTML = `
        <span class="state-chip current">q₀ · awal</span>
        <span class="state-chip">q₁ · membaca karakter</span>
        <span class="state-chip">qᶠ · diterima</span>
      `;
    });

    identifierInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") testIdentifier();
    });

    let transactionState = 0;

    const transactionNames = [
      "CART",
      "AWAITING PAYMENT",
      "PROCESSING",
      "SHIPPED",
      "COMPLETED"
    ];

    const transactionTransitions = {
      checkout: [0, 1],
      paid: [1, 2],
      ship: [2, 3],
      deliver: [3, 4]
    };

    const transactionStates = document.getElementById("transactionStates");
    const transactionResult = document.getElementById("transactionResult");

    function renderTransaction(message, good = false) {
      transactionStates.innerHTML = transactionNames
        .map((name, i) => {
          return `<span class="state-chip ${i === transactionState ? "current" : ""}">${name}</span>`;
        })
        .join("");

      transactionResult.className = `demo-result${good ? " good" : ""}`;
      transactionResult.textContent = message;
    }

    document.querySelectorAll("[data-event]").forEach((button) => {
      button.addEventListener("click", () => {
        const eventName = button.dataset.event;
        const transition = transactionTransitions[eventName];

        if (transactionState !== transition[0]) {
          renderTransaction(
            `Transition rejected: “${button.textContent}” is not valid while the state is ${transactionNames[transactionState]}.`,
            false
          );
          return;
        }

        transactionState = transition[1];

        renderTransaction(
          `Transition successful: ${transactionNames[transition[0]]} → ${transactionNames[transactionState]}.`,
          true
        );
      });
    });

    document.getElementById("resetTransaction").addEventListener("click", () => {
      transactionState = 0;
      renderTransaction("Initial state: CART. Select “Checkout” to begin.");
    });
  }

  /* ---------------------------------------------------------------------
     9. READING PROGRESS INDICATOR
     --------------------------------------------------------------------- */
  const progress = document.getElementById("readingProgress");

  function updateReadingProgress() {
    if (!progress) return;

    const scrollable = document.documentElement.scrollHeight - window.innerHeight;

    progress.style.width =
      `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
  }

  window.addEventListener("scroll", updateReadingProgress, { passive: true });
  window.addEventListener("resize", updateReadingProgress);

  updateReadingProgress();

  /* ---------------------------------------------------------------------
     10. INITIAL SETTINGS
     --------------------------------------------------------------------- */
  applyLanguage("en");
})();