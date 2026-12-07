const APP_DATA = {
  "ui": {
    "en": {
      "appTitle": "CyberSec Roadmap 2027",
      "appSubtitle": "Step-by-Step Practical Guide • EN / PL",
      "langLabel": "EN → PL",
      "langFlag": "🇬🇧",
      "tabLearn": "📘 Roadmap",
      "tabCheats": "⚡ Ports & Commands",
      "tabPractice": "🎯 Practice (20 Q)",
      "progressLabel": "Completed Lessons",
      "searchPlaceholder": "Search topic, protocol, port, concept...",
      "allModules": "All 16 Roadmap Modules",
      "backBtn": "← Back to Roadmap",
      "readyBadge": "Ready",
      "soonBadge": "Ready",
      "doneBadge": "Done ✓",
      "markDone": "Mark Lesson as Completed",
      "markedDone": "Completed ✓ (Click to undo)",
      "warningLabel": "Myth vs Reality / Security Risk",
      "tipLabel": "Practitioner Takeaway",
      "cheatSearchPlaceholder": "Filter port (e.g. 22, 445, DNS) or command...",
      "subPorts": "🔌 Critical Ports & Protocols",
      "subCommands": "⌨️ Diagnostic & Admin Commands",
      "secNoteLabel": "Security & Hardening:",
      "quizTitle": "Interactive Knowledge Check",
      "quizDesc": "Practice key concepts, network ports, protocols, and defensive principles.",
      "quizAll": "All Available Topics (Mixed 20 Questions)",
      "startQuizBtn": "New 20-Question Session",
      "scoreLabel": "Session Score"
    },
    "pl": {
      "appTitle": "CyberSec Roadmap 2027",
      "appSubtitle": "Praktyczna droga krok po kroku • EN / PL",
      "langLabel": "PL → EN",
      "langFlag": "🇵🇱",
      "tabLearn": "📘 Mapa nauki",
      "tabCheats": "⚡ Porty i komendy",
      "tabPractice": "🎯 Ćwiczenia (20 pytań)",
      "progressLabel": "Ukończone lekcje",
      "searchPlaceholder": "Szukaj tematu, protokołu, portu, pojęcia...",
      "allModules": "Wszystkie 16 modułów roadmapy",
      "backBtn": "← Wróć do mapy nauki",
      "readyBadge": "Gotowe",
      "soonBadge": "Gotowe",
      "doneBadge": "Ukończono ✓",
      "markDone": "Oznacz lekcję jako ukończoną",
      "markedDone": "Ukończono ✓ (Kliknij, aby cofnąć)",
      "warningLabel": "Mit vs Rzeczywistość / Ryzyko",
      "tipLabel": "Wniosek praktyczny",
      "cheatSearchPlaceholder": "Filtruj port (np. 22, 445, DNS) lub komendę...",
      "subPorts": "🔌 Kluczowe porty i protokoły",
      "subCommands": "⌨️ Komendy diagnostyczne i admina",
      "secNoteLabel": "Bezpieczeństwo i hardening:",
      "quizTitle": "Interaktywne ćwiczenia sprawdzające",
      "quizDesc": "Przećwicz kluczowe pojęcia, porty sieciowe, protokoły i zasady obrony.",
      "quizAll": "Wszystkie dostępne tematy (Miks 20 pytań)",
      "startQuizBtn": "Nowa sesja 20 pytań",
      "scoreLabel": "Wynik sesji"
    }
  },
  "modules": [
    {
      "id": 1,
      "en": "① Computer Science Fundamentals",
      "pl": "① Fundamenty informatyki i architektury"
    },
    {
      "id": 2,
      "en": "② Networking Fundamentals",
      "pl": "② Fundamenty sieci komputerowych"
    },
    {
      "id": 3,
      "en": "③ Linux & Windows Administration",
      "pl": "③ Administracja Linux i Windows"
    },
    {
      "id": 4,
      "en": "④ Programming & Scripting",
      "pl": "④ Programowanie i skryptowanie"
    },
    {
      "id": 5,
      "en": "⑤ Cybersecurity Fundamentals",
      "pl": "⑤ Fundamenty cyberbezpieczeństwa"
    },
    {
      "id": 6,
      "en": "⑥ Ethical Hacking & Penetration Testing",
      "pl": "⑥ Etyczny hacking i testy penetracyjne"
    },
    {
      "id": 7,
      "en": "⑦ Web & Application Security",
      "pl": "⑦ Bezpieczeństwo aplikacji webowych"
    },
    {
      "id": 8,
      "en": "⑧ Network Security",
      "pl": "⑧ Bezpieczeństwo sieci"
    },
    {
      "id": 9,
      "en": "⑨ Security Operations (SOC)",
      "pl": "⑨ Operacje bezpieczeństwa (SOC)"
    },
    {
      "id": 10,
      "en": "⑩ Digital Forensics & Malware Analysis",
      "pl": "⑩ Informatyka śledcza i analiza malware"
    },
    {
      "id": 11,
      "en": "⑪ Cloud & Infrastructure Security",
      "pl": "⑪ Bezpieczeństwo chmury i infrastruktury"
    },
    {
      "id": 12,
      "en": "⑫ Cryptography & Data Protection",
      "pl": "⑫ Kryptografia i ochrona danych"
    },
    {
      "id": 13,
      "en": "⑬ Advanced Security & AI",
      "pl": "⑬ Zaawansowane bezpieczeństwo i AI"
    },
    {
      "id": 14,
      "en": "⑭ Essential Cybersecurity Tools",
      "pl": "⑭ Kluczowe narzędzia cyberbezpieczeństwa"
    },
    {
      "id": 15,
      "en": "⑮ Certifications & Practice Platforms",
      "pl": "⑮ Certyfikaty i platformy treningowe"
    },
    {
      "id": 16,
      "en": "⑯ Hands-On Projects & Career Paths",
      "pl": "⑯ Projekty praktyczne i ścieżki kariery"
    }
  ],
  "lessons": [
    {
      "id": 1,
      "moduleId": 1,
      "ready": true,
      "en": {
        "title": "How Computers Work: CPU, RAM, Storage, Stack & Heap",
        "summary": "Instruction execution, virtual memory layout, and why memory management errors cause classic security flaws.",
        "sections": [
          {
            "heading": "1. Execution Pipeline: Storage → RAM → CPU Registers",
            "paragraphs": [
              "Persistent storage (SSD/NVMe) holds programs and files when power is off, but access latency is orders of magnitude slower than RAM. When you launch an executable, the OS loader maps its code and data segments into virtual memory backed by RAM.",
              "The CPU fetches machine instructions pointed to by the Instruction Pointer (RIP on x86-64), decodes them, and executes operations using ultra-fast internal registers and L1/L2/L3 caches."
            ],
            "bullets": [
              "<strong>User Mode vs Kernel Mode (Ring 3 vs Ring 0):</strong> Applications run in unprivileged User Mode; hardware access, page tables, and scheduling require privileged Kernel Mode via system calls.",
              "<strong>Virtual Address Space:</strong> Each process gets isolated virtual addresses translated to physical RAM by the MMU (Memory Management Unit), preventing one process from directly reading another's memory."
            ]
          },
          {
            "heading": "2. Process Memory Layout: .text, .data, Heap & Stack",
            "paragraphs": [
              "Inside a running process, memory is structured into distinct regions with specific read/write/execute permissions (W^X — Write XOR Execute):"
            ],
            "bullets": [
              "<strong>.text (Code):</strong> Read + Execute (not writable) machine instructions.",
              "<strong>Heap:</strong> Dynamically allocated memory (`malloc`, `new`) for objects whose lifetime outlives a single function call.",
              "<strong>Stack:</strong> LIFO region storing function stack frames, local variables, saved frame pointers, and the <strong>return address</strong>."
            ],
            "code": "High Addresses\n[   Stack (grows down)  ] -> local vars, return addresses\n          |\n          v\n      (free space)\n          ^\n          |\n[   Heap  (grows up)    ] -> dynamic allocations\n[   .bss / .data        ] -> global/static variables\n[   .text (RX only)     ] -> compiled CPU instructions\nLow Addresses"
          }
        ],
        "warning": "Mitigations like ASLR (address randomization), DEP/NX (non-executable stack/heap), and Stack Canaries raise the bar against memory corruption, but they do not fix root-cause bounds-checking bugs in unsafe code.",
        "tip": "Whenever you analyze a low-level vulnerability in C/C++, identify which memory region is affected: stack buffer, heap object lifecycle (use-after-free), or integer arithmetic."
      },
      "pl": {
        "title": "Jak działa komputer: CPU, RAM, pamięć masowa, stos i sterta",
        "summary": "Wykonywanie instrukcji, układ pamięci wirtualnej procesu oraz przyczyny niskopoziomowych błędów pamięci.",
        "sections": [
          {
            "heading": "1. Ścieżka wykonania: Dysk → RAM → Rejestry CPU",
            "paragraphs": [
              "Pamięć masowa (SSD/NVMe) przechowuje programy i dane trwale po wyłączeniu zasilania, ale jest wielokrotnie wolniejsza niż RAM. Gdy uruchamiasz program, loader systemu operacyjnego mapuje jego sekcje kodu i danych do wirtualnej przestrzeni adresowej w pamięci RAM.",
              "Procesor (CPU) pobiera instrukcje maszynowe spod adresu we wskaźniku instrukcji (RIP w architekturze x86-64), dekoduje je i wykonuje na błyskawicznych rejestrach oraz pamięci podręcznej cache L1/L2/L3."
            ],
            "bullets": [
              "<strong>Tryb użytkownika vs tryb jądra (Ring 3 vs Ring 0):</strong> zwykłe aplikacje działają w ograniczonym trybie użytkownika; dostęp do sprzętu i tablic stron wymaga uprzywilejowanego jądra przez wywołania systemowe (syscalls).",
              "<strong>Wirtualna przestrzeń adresowa:</strong> każdy proces widzi własną izolowaną przestrzeń adresów tłumaczoną przez jednostkę MMU na fizyczny RAM."
            ]
          },
          {
            "heading": "2. Układ pamięci procesu: .text, .data, sterta i stos",
            "paragraphs": [
              "Pamięć uruchomionego procesu dzieli się na obszary o ściśle określonych uprawnieniach odczytu, zapisu i wykonywania (zasada W^X — Write XOR Execute):"
            ],
            "bullets": [
              "<strong>.text (Kod):</strong> tylko do odczytu i wykonywania (RX) — bez prawa zapisu.",
              "<strong>Sterta (Heap):</strong> dynamicznie przydzielana pamięć (`malloc`, `new`) na obiekty żyjące dłużej niż pojedyncze wywołanie funkcji.",
              "<strong>Stos (Stack):</strong> obszar LIFO przechowujący ramki funkcji, zmienne lokalne oraz <strong>adres powrotu (return address)</strong>."
            ],
            "code": "Wysokie adresy\n[   Stos (rośnie w dół) ] -> zmienne lokalne, adresy powrotu\n          |\n          v\n    (wolna przestrzeń)\n          ^\n          |\n[   Sterta (rośnie w górę)] -> dynamiczne alokacje\n[   .bss / .data          ] -> zmienne globalne i statyczne\n[   .text (tylko RX)      ] -> skompilowane instrukcje CPU\nNiskie adresy"
          }
        ],
        "warning": "Mechanizmy takie jak ASLR (losowanie adresów), DEP/NX (zakaz wykonywania kodu ze stosu/sterty) i kanarki stosu utrudniają ataki, ale nie usuwają źródłowego błędu braku kontroli granic zapisu w kodzie.",
        "tip": "Analizując dowolną lukę niskopoziomową w C/C++, zawsze określ najpierw obszar pamięci: bufor na stosie, cykl życia obiektu na stercie (use-after-free) czy przepełnienie liczby całkowitej."
      }
    },
    {
      "id": 2,
      "moduleId": 1,
      "ready": true,
      "en": {
        "title": "Operating Systems, Processes, Threads & Filesystems",
        "summary": "Scheduling, inter-process communication, Linux/Windows filesystem internals, and access permissions.",
        "sections": [
          {
            "heading": "1. Processes, Threads & IPC",
            "paragraphs": [
              "A <strong>process</strong> is an isolated execution container with its own virtual address space, file descriptors, and security context (UID/GID in Linux, Security Token/SID in Windows). A <strong>thread</strong> is a unit of CPU scheduling inside a process that shares memory and open handles with sibling threads.",
              "Because processes are isolated, they exchange data via <strong>IPC (Inter-Process Communication)</strong>: anonymous/named pipes, Unix domain sockets, shared memory, signals, and RPC."
            ],
            "bullets": [
              "<strong>Race Conditions (TOCTOU):</strong> When two threads or processes access a shared resource concurrently without proper locking, security checks can be bypassed between check time and use time.",
              "<strong>Daemons & Services:</strong> Background processes often run as `root` or `NT AUTHORITY\\SYSTEM`; overly permissive IPC endpoints or writable binary paths lead to local privilege escalation."
            ]
          },
          {
            "heading": "2. Filesystems & Permission Models (POSIX vs NTFS)",
            "paragraphs": [
              "Filesystems organize raw storage blocks into directories, files, and metadata (inodes in ext4/XFS, Master File Table records in NTFS)."
            ],
            "bullets": [
              "<strong>Linux Permissions & Special Bits:</strong> Owner/Group/Others (`rwx`), plus `SUID` (executes with file owner's privileges), `SGID`, and `Sticky Bit` (used on `/tmp` so users can only delete their own files).",
              "<strong>Windows NTFS ACLs:</strong> Granular Access Control Lists containing Access Control Entries (Allow/Deny) evaluated in canonical order (explicit Deny overrides Allow)."
            ],
            "code": "# Check Linux file permissions & SUID binaries\nls -la /etc/shadow\nfind / -perm -4000 -type f 2>/dev/null\n\n# Check Windows NTFS ACLs\nicacls C:\\ProgramData"
          }
        ],
        "warning": "Setting permissions to `777` in Linux or granting `Everyone: Full Control` in Windows breaks user isolation and frequently enables local privilege escalation.",
        "tip": "During triage, inspect parent-child process trees (`PPID` -> `PID`): a document reader or web server spawning an interactive shell is an immediate red flag."
      },
      "pl": {
        "title": "Systemy operacyjne, procesy, wątki i systemy plików",
        "summary": "Planowanie czasu CPU, komunikacja międzyprocesowa IPC, budowa systemów plików oraz modele uprawnień.",
        "sections": [
          {
            "heading": "1. Procesy, wątki i komunikacja międzyprocesowa (IPC)",
            "paragraphs": [
              "<strong>Proces</strong> to odizolowane środowisko wykonania posiadające własną wirtualną przestrzeń adresową, deskryptory plików i kontekst bezpieczeństwa (UID/GID w Linuxie, Token/SID w Windowsie). <strong>Wątek</strong> to jednostka wykonania wewnątrz procesu, współdzieląca pamięć z innymi wątkami tego samego procesu.",
              "Do wymiany danych między odizolowanymi procesami służą mechanizmy <strong>IPC</strong>: potoki (pipes / named pipes), gniazda lokalne (Unix sockets), pamięć współdzielona, sygnały oraz RPC."
            ],
            "bullets": [
              "<strong>Wyścigi (Race Conditions / TOCTOU):</strong> gdy dwa wątki lub procesy operują na wspólnym zasobie bez synchronizacji, stan może zmienić się między momentem sprawdzenia uprawnień a momentem użycia zasobu.",
              "<strong>Demony i usługi (Services):</strong> procesy w tle często działają jako `root` lub `SYSTEM` — zbyt szerokie uprawnienia na ich potokach IPC lub plikach wykonywalnych prowadzą do lokalnej eskalacji uprawnień."
            ]
          },
          {
            "heading": "2. Systemy plików i modele uprawnień (POSIX vs NTFS)",
            "paragraphs": [
              "Systemy plików odwzorowują bloki dyskowe na katalogi, pliki i metadane (struktury `inode` w ext4/XFS, rekordy MFT w NTFS)."
            ],
            "bullets": [
              "<strong>Uprawnienia Linux i bity specjalne:</strong> Właściciel/Grupa/Inni (`rwx`) oraz `SUID` (uruchomienie z prawami właściciela pliku), `SGID` i `Sticky Bit` (np. na `/tmp`, aby użytkownik mógł usuwać tylko własne pliki).",
              "<strong>Listy ACL w Windows NTFS:</strong> szczegółowe wpisy ACE (Zezwól / Odmów), gdzie jawna odmowa (Explicit Deny) ma pierwszeństwo przed zezwoleniem."
            ],
            "code": "# Sprawdzenie uprawnień w Linux i plików z bitem SUID\nls -la /etc/shadow\nfind / -perm -4000 -type f 2>/dev/null\n\n# Sprawdzenie list ACL w Windows\nicacls C:\\ProgramData"
          }
        ],
        "warning": "Nadawanie uprawnień `777` w Linuxie lub pełnego dostępu dla grupy `Wszyscy (Everyone)` w Windowsie niszczy izolację użytkowników i często otwiera drogę do eskalacji uprawnień.",
        "tip": "Podczas analizy zdarzeń zawsze sprawdzaj drzewo procesów (`PPID` -> `PID`): edytor dokumentów lub serwer WWW uruchamiający powłokę systemową to natychmiastowy sygnał alarmowy."
      }
    },
    {
      "id": 3,
      "moduleId": 1,
      "ready": true,
      "en": {
        "title": "Binary, Hexadecimal, Encoding & Virtualization Foundations",
        "summary": "Base-2/Base-16 math for network masks and memory offsets, plus hypervisors vs containers.",
        "sections": [
          {
            "heading": "1. Binary (Base-2) and Hexadecimal (Base-16)",
            "paragraphs": [
              "Computers store all state in bits (`0` or `1`). Eight bits form 1 <strong>byte</strong> (values `0` to `255` in decimal, or `0x00` to `0xFF` in hexadecimal). Each hex digit represents exactly 4 bits (a nibble), making hex ideal for reading memory addresses, MAC addresses, file magic bytes, and packet dumps."
            ],
            "bullets": [
              "<strong>Bitwise Operations (`AND`, `OR`, `XOR`, bit shifts):</strong> Used constantly in IP subnetting (`IP AND Mask = Network ID`), file permission bitmasks, and cryptographic primitives.",
              "<strong>File Magic Bytes:</strong> Programs identify true file types by header bytes rather than extensions — e.g., `4D 5A` (`MZ`) for Windows PE executables, `7F 45 4C 46` (`.ELF`) for Linux binaries, `25 50 44 46` (`%PDF`)."
            ],
            "code": "Decimal: 192       . 168       . 1         . 10\nBinary:  11000000  . 10101000  . 00000001  . 00001010\nHex:     0xC0      . 0xA8      . 0x01      . 0x0A"
          },
          {
            "heading": "2. Virtualization (VMs) vs Containers (Docker)",
            "paragraphs": [
              "<strong>Virtual Machines</strong> run a full guest OS and separate kernel on top of a hypervisor (Type 1 bare-metal like KVM/ESXi/Hyper-V; Type 2 hosted like VirtualBox/VMware). <strong>Containers</strong> share the host OS kernel and isolate workloads via Linux <strong>namespaces</strong> (PID, net, mnt, user) and <strong>cgroups</strong> (CPU/RAM limits)."
            ],
            "bullets": [
              "<strong>Lab Isolation Rule:</strong> Use VMs with snapshots and Host-Only / Internal networks when testing untrusted binaries or vulnerable targets."
            ]
          }
        ],
        "warning": "Never rely on file extensions alone (like `invoice.pdf.exe`) — always verify magic bytes (`file` command on Linux) and content types.",
        "tip": "Memorize powers of 2 up to 2^16 (65536 — total TCP/UDP ports) and 2^8 (256 — values in one IPv4 octet)."
      },
      "pl": {
        "title": "System binarny, szesnastkowy (Hex), bajty magiczne i wirtualizacja",
        "summary": "Przeliczanie systemów liczbowych dla masek sieciowych i adresów pamięci oraz izolacja VM kontra kontenery.",
        "sections": [
          {
            "heading": "1. System binarny (Base-2) i szesnastkowy (Base-16 / Hex)",
            "paragraphs": [
              "Komputer zapisuje wszystko w bitach (`0` lub `1`). Osiem bitów tworzy 1 <strong>bajt</strong> (wartości od `0` do `255` dziesiętnie, czyli `0x00` do `0xFF` szesnastkowo). Jedna cyfra hex odpowiada dokładnie 4 bitom, dlatego format szesnastkowy jest standardem w adresach pamięci, adresach MAC, zrzutach pakietów i nagłówkach plików."
            ],
            "bullets": [
              "<strong>Operacje bitowe (`AND`, `OR`, `XOR`, przesunięcia):</strong> podstawa obliczania podsieci IP (`IP AND Maska = Adres sieci`), masek uprawnień oraz algorytmów kryptograficznych.",
              "<strong>Bajty magiczne (Magic Bytes):</strong> prawdziwy typ pliku rozpoznaje się po pierwszych bajtach nagłówka, a nie po rozszerzeniu — np. `4D 5A` (`MZ`) dla plików Windows EXE/DLL, `7F 45 4C 46` (`.ELF`) dla binarek Linux, `25 50 44 46` (`%PDF`)."
            ],
            "code": "Dziesiętnie: 192       . 168       . 1         . 10\nBinarnie:    11000000  . 10101000  . 00000001  . 00001010\nHex:         0xC0      . 0xA8      . 0x01      . 0x0A"
          },
          {
            "heading": "2. Wirtualizacja (VM) kontra kontenery (Docker)",
            "paragraphs": [
              "<strong>Maszyna wirtualna (VM)</strong> uruchamia pełny system gościa z własnym jądrem na hipernadzorcy (Typ 1 bare-metal jak KVM/ESXi/Hyper-V; Typ 2 jak VirtualBox/VMware). <strong>Kontener</strong> współdzieli jądro hosta i izoluje procesy mechanizmami <strong>namespaces</strong> oraz <strong>cgroups</strong>."
            ],
            "bullets": [
              "<strong>Zasada izolacji labu:</strong> do testowania nieznanych plików i podatnych maszyn używaj VM ze snapshotami w wydzielonej sieci wewnętrznej (Host-Only / Internal)."
            ]
          }
        ],
        "warning": "Nigdy nie ufaj samemu rozszerzeniu nazwy pliku (np. `faktura.pdf.exe`) — zawsze weryfikuj prawdziwy nagłówek pliku (polecenie `file` w Linuxie).",
        "tip": "Zapamiętaj potęgi dwójki do 2^16 (65536 — maksymalna liczba portów TCP/UDP) oraz 2^8 (256 — liczba kombinacji w jednym oktecie adresu IPv4)."
      }
    },
    {
      "id": 4,
      "moduleId": 2,
      "ready": true,
      "en": {
        "title": "OSI & TCP/IP Models, Encapsulation, IP Subnetting & ARP",
        "summary": "How frames, packets, and segments traverse local and routed networks, plus CIDR subnet math.",
        "sections": [
          {
            "heading": "1. Layered Networking & Encapsulation",
            "paragraphs": [
              "Network stacks separate responsibilities so applications do not care whether bits travel over fiber, copper, or Wi-Fi. As data moves down the stack, each layer wraps it with a header (<strong>encapsulation</strong>): Application Data → TCP/UDP Segment (Ports) → IP Packet (Logical IPs) → Ethernet Frame (MAC Addresses)."
            ],
            "bullets": [
              "<strong>Layer 2 (Data Link — Ethernet, Wi-Fi, MAC, ARP):</strong> Delivers frames inside a single local broadcast domain (LAN).",
              "<strong>Layer 3 (Network — IPv4/IPv6, ICMP, Routing):</strong> Routes packets across different networks toward the destination IP.",
              "<strong>Layer 4 (Transport — TCP, UDP):</strong> Multiplexes applications via ports (1–65535) and manages reliability."
            ]
          },
          {
            "heading": "2. CIDR Subnetting, Private Ranges (RFC 1918) & ARP",
            "paragraphs": [
              "An IPv4 address is 32 bits. A CIDR prefix like `/24` (`255.255.255.0`) reserves the first 24 bits for the network ID and leaves 8 bits for hosts (`2^8 - 2 = 254` usable hosts, excluding network address `.0` and broadcast `.255`).",
              "Before sending an Ethernet frame to a local IP (or the Default Gateway), a host broadcasts an <strong>ARP Request</strong> to resolve the target IP to a 48-bit physical <strong>MAC address</strong>."
            ],
            "code": "RFC 1918 Private IPv4 Ranges:\n- 10.0.0.0/8      (10.0.0.0   - 10.255.255.255)\n- 172.16.0.0/12   (172.16.0.0 - 172.31.255.255)\n- 192.168.0.0/16  (192.168.0.0 - 192.168.255.255)"
          }
        ],
        "warning": "ARP is stateless and unauthenticated — an attacker on the same LAN/Wi-Fi can send forged ARP replies (ARP Spoofing) to intercept traffic unless Dynamic ARP Inspection (DAI) and encrypted protocols (TLS/SSH) are used.",
        "tip": "Check `ip addr`, `ip route`, and `ip neigh` (Linux) or `ipconfig /all`, `route print`, and `arp -a` (Windows) to see your live L2/L3 state."
      },
      "pl": {
        "title": "Modele OSI i TCP/IP, enkapsulacja, podsieci CIDR oraz ARP",
        "summary": "Jak ramki, pakiety i segmenty wędrują przez sieci lokalne i routowane oraz jak liczyć maski CIDR.",
        "sections": [
          {
            "heading": "1. Warstwy sieciowe i enkapsulacja danych",
            "paragraphs": [
              "Stos sieciowy dzieli zadania na niezależne warstwy, dzięki czemu aplikacja nie musi wiedzieć, czy dane płyną światłowodem, skrętką czy przez Wi-Fi. Schodząc w dół stosu, każda warstwa dokłada swój nagłówek (<strong>enkapsulacja</strong>): Dane aplikacji → Segment TCP/UDP (porty) → Pakiet IP (adresy IP) → Ramka Ethernet (adresy MAC)."
            ],
            "bullets": [
              "<strong>Warstwa 2 (Łącza danych — Ethernet, Wi-Fi, MAC, ARP):</strong> dostarcza ramki w obrębie jednej sieci lokalnej (domeny rozgłoszeniowej LAN).",
              "<strong>Warstwa 3 (Sieciowa — IPv4/IPv6, ICMP, routing):</strong> wyznacza trasę pakietów między różnymi sieciami.",
              "<strong>Warstwa 4 (Transportowa — TCP, UDP):</strong> kieruje ruch do konkretnych aplikacji przez porty (1–65535) i zarządza niezawodnością."
            ]
          },
          {
            "heading": "2. Podsieci CIDR, adresy prywatne (RFC 1918) i protokół ARP",
            "paragraphs": [
              "Adres IPv4 ma 32 bity. Prefiks CIDR `/24` (`255.255.255.0`) oznacza 24 bity części sieciowej i 8 bitów na hosty (`2^8 - 2 = 254` użyteczne adresy, po odjęciu adresu sieci `.0` i rozgłoszeniowego `.255`).",
              "Przed wysłaniem ramki do hosta w tej samej podsieci (lub do bramy domyślnej) system wysyła zapytanie rozgłoszeniowe <strong>ARP</strong>, aby poznać fizyczny 48-bitowy adres <strong>MAC</strong> odbiorcy."
            ],
            "code": "Prywatne zakresy adresów IPv4 (RFC 1918):\n- 10.0.0.0/8      (10.0.0.0   - 10.255.255.255)\n- 172.16.0.0/12   (172.16.0.0 - 172.31.255.255)\n- 192.168.0.0/16  (192.168.0.0 - 192.168.255.255)"
          }
        ],
        "warning": "Protokół ARP nie ma uwierzytelniania — napastnik w tej samej sieci LAN/Wi-Fi może rozsyłać fałszywe odpowiedzi ARP (ARP Spoofing), dlatego kluczowe są szyfrowanie ruchu (TLS/SSH) oraz Dynamic ARP Inspection (DAI) na przełącznikach.",
        "tip": "Uruchom `ip addr`, `ip route` i `ip neigh` (Linux) lub `ipconfig /all`, `route print` i `arp -a` (Windows), aby zobaczyć na żywo swoje warstwy L2 i L3."
      }
    },
    {
      "id": 5,
      "moduleId": 2,
      "ready": true,
      "en": {
        "title": "TCP vs UDP, 3-Way Handshake, DNS, HTTP/HTTPS & Packet Analysis",
        "summary": "Transport reliability, TCP flags, DNS record types, HTTPS headers/cookies, and Wireshark/tcpdump triage.",
        "sections": [
          {
            "heading": "1. TCP 3-Way Handshake vs Connectionless UDP",
            "paragraphs": [
              "<strong>TCP</strong> guarantees ordered, reliable delivery via sequence numbers, acknowledgments, and retransmissions. Every TCP session opens with a <strong>3-Way Handshake</strong>: `SYN` (client) → `SYN-ACK` (server) → `ACK` (client), and closes via `FIN` or abrupt `RST`.",
              "<strong>UDP</strong> sends lightweight datagrams without handshakes or retransmission overhead — ideal for latency-sensitive protocols like DNS, DHCP, VoIP, and WireGuard."
            ]
          },
          {
            "heading": "2. DNS, HTTP/HTTPS & Packet Capture (PCAP)",
            "paragraphs": [
              "<strong>DNS (port 53)</strong> translates domain names into IPs (`A`/`AAAA`), mail servers (`MX`), aliases (`CNAME`), and security policies (`TXT` for SPF/DKIM/DMARC). Plaintext DNS leaks browsing metadata unless protected with <strong>DoH</strong> or <strong>DoT</strong>.",
              "<strong>HTTPS</strong> wraps HTTP requests/responses inside TLS encryption. Session cookies must enforce `HttpOnly` (blocks JS access), `Secure` (HTTPS only), and `SameSite` (mitigates CSRF)."
            ],
            "code": "# Capture traffic on Linux interface eth0\nsudo tcpdump -i eth0 -nn -s 0 -w capture.pcap\n\n# Useful Wireshark Display Filters\ndns || http.request || tcp.flags.syn == 1"
          }
        ],
        "warning": "Services bound to `0.0.0.0` accept connections on all network interfaces. Databases and internal admin panels should bind to `127.0.0.1` or private management VLANs.",
        "tip": "In Wireshark, right-click any packet and choose `Follow → TCP Stream` to reconstruct the entire application conversation cleanly."
      },
      "pl": {
        "title": "TCP vs UDP, 3-Way Handshake, DNS, HTTP/HTTPS i analiza pakietów",
        "summary": "Niezawodność TCP, flagi połączeń, rekordy DNS, nagłówki/ciasteczka HTTPS oraz analiza w Wiresharku i tcpdump.",
        "sections": [
          {
            "heading": "1. TCP 3-Way Handshake kontra bezpołączeniowy UDP",
            "paragraphs": [
              "<strong>TCP</strong> gwarantuje niezawodne i uporządkowane dostarczanie danych dzięki numerom sekwencyjnym, potwierdzeniom i retransmisji. Każda sesja TCP zaczyna się od <strong>3-Way Handshake</strong>: `SYN` (klient) → `SYN-ACK` (serwer) → `ACK` (klient), a kończy flagą `FIN` lub natychmiastowym zerwaniem `RST`.",
              "<strong>UDP</strong> wysyła lekkie datagramy bez uzgadniania połączenia i bez potwierdzeń — idealne tam, gdzie liczy się niskie opóźnienie (DNS, DHCP, VoIP, WireGuard)."
            ]
          },
          {
            "heading": "2. DNS, HTTP/HTTPS i analiza ruchu (PCAP)",
            "paragraphs": [
              "<strong>DNS (port 53)</strong> tłumaczy nazwy domen na adresy IP (`A`/`AAAA`), wskazuje serwery poczty (`MX`), aliasy (`CNAME`) oraz polityki bezpieczeństwa (`TXT` dla SPF/DKIM/DMARC). Klasyczny DNS leci otwartym tekstem, dlatego warto stosować <strong>DoH</strong> lub <strong>DoT</strong>.",
              "<strong>HTTPS</strong> zamyka ruch HTTP w szyfrowanym tunelu TLS. Ciasteczka sesyjne powinny mieć flagi `HttpOnly` (blokada odczytu z JS), `Secure` (tylko po HTTPS) i `SameSite` (ochrona przed CSRF)."
            ],
            "code": "# Przechwytywanie pakietów na interfejsie eth0 w Linux\nsudo tcpdump -i eth0 -nn -s 0 -w ruch.pcap\n\n# Przydatne filtry wyświetlania w Wiresharku\ndns || http.request || tcp.flags.syn == 1"
          }
        ],
        "warning": "Usługa nasłuchująca na adresie `0.0.0.0` przyjmuje ruch ze wszystkich interfejsów sieciowych. Bazy danych i panele wewnętrzne powinny nasłuchiwać na `127.0.0.1` lub wydzielonej sieci zarządzającej.",
        "tip": "W Wiresharku kliknij prawym przyciskiem dowolny pakiet i wybierz `Follow → TCP Stream`, aby zobaczyć całą rozmowę aplikacji w jednym czytelnym oknie."
      }
    },
    {
      "id": 6,
      "moduleId": 3,
      "ready": true,
      "en": {
        "title": "Linux & Windows Internals, Permissions, Bash, PowerShell & Active Directory",
        "summary": "Core system administration and hardening: Linux permissions, sudo and systemd, Windows AD, GPO, PowerShell and key security Event IDs.",
        "sections": [
          {
            "heading": "1. Linux Permissions, sudoers, Services & Logs",
            "paragraphs": [
              "Linux separates ownership into user (u), group (g), and others (o), with read (r=4), write (w=2), and execute (x=1) bits. Misconfigured SUID/SGID binaries or overly broad sudo rules are classic privilege escalation vectors.",
              "Services run under systemd (systemctl status, journalctl -u <service>), while authentication and system events appear in /var/log/auth.log, /var/log/syslog, or systemd journal."
            ],
            "bullets": [
              "<strong>Least Privilege in sudo:</strong> Avoid NOPASSWD on broad shells or interpreters (such as python, vim, or find) that allow arbitrary command execution.",
              "<strong>File Integrity & Ownership:</strong> Audit world-writable directories (/tmp, /var/tmp) and unexpected SUID binaries using find / -perm -4000 2>/dev/null."
            ],
            "code": "ls -la /etc/sudoers.d/\nfind / -perm -4000 -type f 2>/dev/null\njournalctl -u ssh --since \"1 hour ago\""
          },
          {
            "heading": "2. Windows Active Directory, GPO, PowerShell & Security Event IDs",
            "paragraphs": [
              "Enterprise Windows environments centralize identity and policy in Active Directory (AD) using domains, Organizational Units (OUs), and Group Policy Objects (GPOs). Kerberos and NTLM handle authentication, so tiering administrative accounts (Tier 0/1/2) is essential.",
              "SOC and DFIR analysts rely heavily on Windows Security logs—especially logon successes/failures, process creation, and new account creation."
            ],
            "bullets": [
              "<strong>4624 & 4625:</strong> Successful and failed logons (inspect Logon Type such as Type 2 interactive, Type 3 network, Type 10 RDP).",
              "<strong>4688 & 4720:</strong> Process creation (enable command-line logging) and creation of a new user account in AD/SAM."
            ],
            "code": "Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625} -MaxEvents 10\nGet-ADUser -Filter * | Select-Object SamAccountName, Enabled, LastLogonDate"
          }
        ],
        "warning": "Never run daily administrative tasks or untrusted scripts as root or Domain Admin, and avoid granting Domain Admin rights to service accounts.",
        "tip": "Always correlate authentication events (4624/4625) with process creation (4688) and source IP addresses to separate benign typos from brute-force or lateral movement."
      },
      "pl": {
        "title": "Administracja Linux i Windows, uprawnienia, Bash, PowerShell i Active Directory",
        "summary": "Podstawy administracji i utwardzania systemów: uprawnienia Linux, sudo i systemd, Windows AD, GPO, PowerShell oraz kluczowe Event ID.",
        "sections": [
          {
            "heading": "1. Uprawnienia Linux, sudoers, usługi i logi",
            "paragraphs": [
              "Linux dzieli uprawnienia na właściciela (u), grupę (g) i pozostałych (o) z bitami odczytu (r=4), zapisu (w=2) i wykonania (x=1). Błędnie skonfigurowane binaria SUID/SGID lub zbyt szerokie reguły sudo to częsta droga eskalacji uprawnień.",
              "Usługami zarządza systemd (systemctl status, journalctl -u <usługa>), a logi uwierzytelniania i zdarzeń znajdują się m.in. w /var/log/auth.log, /var/log/syslog lub w dzienniku systemd."
            ],
            "bullets": [
              "<strong>Najmniejsze uprawnienia w sudo:</strong> Unikaj NOPASSWD dla szerokich powłok lub interpreterów (np. python, vim, find), które pozwalają uruchamiać dowolne komendy.",
              "<strong>Audyt plików i uprawnień:</strong> Sprawdzaj katalogi zapisywalne dla wszystkich oraz nietypowe binaria SUID poleceniem find / -perm -4000 2>/dev/null."
            ],
            "code": "ls -la /etc/sudoers.d/\nfind / -perm -4000 -type f 2>/dev/null\njournalctl -u ssh --since \"1 hour ago\""
          },
          {
            "heading": "2. Windows Active Directory, GPO, PowerShell i kluczowe Event ID",
            "paragraphs": [
              "Środowiska firmowe Windows centralizują tożsamości i polityki w Active Directory (AD) z użyciem domen, jednostek organizacyjnych (OU) oraz obiektów GPO. Uwierzytelnianie opiera się m.in. na Kerberos i NTLM, dlatego ważny jest podział kont administracyjnych na warstwy (Tier 0/1/2).",
              "W logach bezpieczeństwa Windows kluczowe są zdarzenia logowania, uruchamiania procesów oraz tworzenia nowych kont."
            ],
            "bullets": [
              "<strong>4624 i 4625:</strong> Udane i nieudane logowania (zwracaj uwagę na Logon Type, np. Typ 2 interaktywne, Typ 3 sieciowe, Typ 10 RDP).",
              "<strong>4688 i 4720:</strong> Utworzenie procesu (warto włączyć logowanie linii poleceń) oraz utworzenie nowego konta użytkownika."
            ],
            "code": "Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625} -MaxEvents 10\nGet-ADUser -Filter * | Select-Object SamAccountName, Enabled, LastLogonDate"
          }
        ],
        "warning": "Nie wykonuj codziennej pracy na koncie root ani Domain Admin i nie nadawaj uprawnień Domain Admin kontom usługowym.",
        "tip": "Łącz zdarzenia logowania (4624/4625) z tworzeniem procesów (4688) i adresami IP, aby odróżnić zwykłe pomyłki od ataków słownikowych lub ruchu bocznego."
      }
    },
    {
      "id": 7,
      "moduleId": 4,
      "ready": true,
      "en": {
        "title": "Python, Bash, PowerShell, SQL, Git & Secure Coding Foundations",
        "summary": "Automation and defensive coding: log parsing in Python, safe subprocess execution, parameterized SQL queries, and Git secret hygiene.",
        "sections": [
          {
            "heading": "1. Automation with Python, Bash & PowerShell",
            "paragraphs": [
              "Security analysts and engineers automate repetitive tasks—such as parsing firewall/web logs, normalizing IOCs, or checking baseline configurations—using Python, Bash, and PowerShell.",
              "When invoking external tools from Python, avoid shell=True with untrusted input and pass arguments as a list to subprocess.run() to prevent command injection."
            ],
            "bullets": [
              "<strong>Safe Subprocess Calls:</strong> Use list arguments ([\"ping\", \"-c\", \"1\", target]) rather than concatenating shell strings.",
              "<strong>Defensive File & Path Handling:</strong> Validate paths and use pathlib.Path.resolve() to guard against directory traversal."
            ],
            "code": "import subprocess\nfrom pathlib import Path\n\nres = subprocess.run([\"uname\", \"-a\"], capture_output=True, text=True, check=True)\nprint(res.stdout.strip())"
          },
          {
            "heading": "2. SQL Safety & Git Hygiene",
            "paragraphs": [
              "Building SQL queries via string concatenation allows attackers to manipulate query logic (SQL Injection). Always use parameterized queries (bound parameters) and enforce least-privileged database roles.",
              "In Git repositories, committing API keys, private SSH keys, or .env files exposes secrets permanently in commit history even if deleted in a later commit."
            ],
            "bullets": [
              "<strong>Parameterized Queries:</strong> Pass user values as separate parameters rather than interpolating strings into SQL.",
              "<strong>Git Secrets Hygiene:</strong> Use .gitignore, store secrets in a vault/environment variables outside the repo, and scan commits before pushing."
            ],
            "code": "# Safe parameterized SQL example (Python sqlite3)\ncur.execute(\"SELECT id, role FROM users WHERE email = ?\", (user_email,))"
          }
        ],
        "warning": "Never hardcode passwords, tokens, or private keys in source code or push .env files to GitHub.",
        "tip": "Start every automation script with input validation, clear error handling, and small, testable functions before scaling it up."
      },
      "pl": {
        "title": "Python, Bash, PowerShell, SQL, Git i fundamenty bezpiecznego kodowania",
        "summary": "Automatyzacja i bezpieczny kod: analiza logów w Pythonie, bezpieczne wywołania subprocess, zapytania parametryzowane SQL oraz higiena Git.",
        "sections": [
          {
            "heading": "1. Automatyzacja w Pythonie, Bash i PowerShell",
            "paragraphs": [
              "Analitycy i inżynierowie bezpieczeństwa automatyzują powtarzalne czynności—np. parsowanie logów, porządkowanie wskaźników (IOC) czy kontrolę konfiguracji—za pomocą Pythona, Bash i PowerShell.",
              "Uruchamiając zewnętrzne polecenia z poziomu Pythona, unikaj shell=True przy nieufnych danych i przekazuj argumenty jako listę do subprocess.run(), aby chronić się przed command injection."
            ],
            "bullets": [
              "<strong>Bezpieczne subprocess:</strong> Przekazuj listę argumentów ([\"uname\", \"-a\"]) zamiast składać jeden ciąg znaków dla powłoki.",
              "<strong>Ścieżki i pliki:</strong> Waliduj dane wejściowe i używaj pathlib.Path.resolve(), aby ograniczyć ryzyko path traversal."
            ],
            "code": "import subprocess\nfrom pathlib import Path\n\nres = subprocess.run([\"uname\", \"-a\"], capture_output=True, text=True, check=True)\nprint(res.stdout.strip())"
          },
          {
            "heading": "2. Bezpieczny SQL i higiena pracy z Git",
            "paragraphs": [
              "Sklejanie zapytań SQL przez konkatenację ciągów znaków umożliwia atak SQL Injection. Zawsze stosuj zapytania parametryzowane oraz minimalne uprawnienia konta bazodanowego.",
              "Wrzucenie kluczy API, kluczy prywatnych lub pliku .env do repozytorium Git sprawia, że sekret trafia do historii commitów—samo jego usunięcie w kolejnym commicie nie usuwa go z historii."
            ],
            "bullets": [
              "<strong>Zapytania parametryzowane:</strong> Przekazuj wartości od użytkownika jako osobne parametry, a nie część treści zapytania SQL.",
              "<strong>Higiena Git:</strong> Stosuj .gitignore, trzymaj sekrety w bezpiecznym menedżerze/zmiennych środowiskowych i sprawdzaj commity przed wysłaniem."
            ],
            "code": "# Bezpieczne zapytanie parametryzowane (Python sqlite3)\ncur.execute(\"SELECT id, role FROM users WHERE email = ?\", (user_email,))"
          }
        ],
        "warning": "Nigdy nie wpisuj haseł, tokenów ani kluczy prywatnych na sztywno w kodzie ani nie wrzucaj plików .env na GitHuba.",
        "tip": "Zadbaj w każdym skrypcie o walidację wejścia, obsługę błędów i małe, czytelne funkcje zamiast jednego długiego skryptu."
      }
    },
    {
      "id": 8,
      "moduleId": 5,
      "ready": true,
      "en": {
        "title": "CIA Triad, AuthN/AuthZ, Threat Modeling, Risk & Zero Trust",
        "summary": "Core security architecture: Confidentiality-Integrity-Availability, Authentication vs Authorization, STRIDE threat modeling, Risk Management, and Zero Trust.",
        "sections": [
          {
            "heading": "1. CIA Triad, AuthN vs AuthZ & MFA",
            "paragraphs": [
              "Information security rests on three pillars: Confidentiality (preventing unauthorized disclosure via encryption and access control), Integrity (detecting/preventing unauthorized modification via hashes and signatures), and Availability (keeping systems resilient via backups and redundancy).",
              "Authentication (AuthN) verifies who you are (passwords, FIDO2/WebAuthn passkeys, certificates), while Authorization (AuthZ) determines what you are allowed to access (RBAC, ABAC, least privilege)."
            ],
            "bullets": [
              "<strong>Phishing-Resistant MFA:</strong> Hardware security keys and FIDO2 passkeys bind authentication to the legitimate domain origin, neutralizing adversary-in-the-middle (AiTM) phishing proxies.",
              "<strong>Defense in Depth:</strong> Layer identity controls, network segmentation, endpoint hardening, and monitoring so no single failure compromises the organization."
            ],
            "code": "# Example: verifying file integrity with SHA-256\nsha256sum ubuntu-server.iso"
          },
          {
            "heading": "2. STRIDE Threat Modeling, Risk & Zero Trust Architecture",
            "paragraphs": [
              "Threat modeling asks four questions: What are we building? What can go wrong? What are we going to do about it? Did we do a good job? STRIDE categorizes threats into Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, and Elevation of Privilege.",
              "Zero Trust replaces implicit trust based on network location ('inside the VPN/LAN') with continuous verification of identity, device health, and least-privilege access per request."
            ],
            "bullets": [
              "<strong>Risk Formula:</strong> Risk combines Threat, Vulnerability, and Business Impact—managed via Mitigate, Transfer, Accept, or Avoid.",
              "<strong>Zero Trust Pillars:</strong> Verify explicitly, use least-privilege access, and assume breach."
            ]
          }
        ],
        "warning": "Treating internal network access (LAN or VPN) as automatically trusted allows attackers who phish one workstation to move laterally across servers.",
        "tip": "Apply STRIDE early during system design—fixing an architectural authorization flaw before deployment is orders of magnitude cheaper than patching it in production."
      },
      "pl": {
        "title": "Triada CIA, AuthN/AuthZ, modelowanie zagrożeń, ryzyko i Zero Trust",
        "summary": "Fundamenty architektury bezpieczeństwa: Poufność-Integralność-Dostępność, AuthN vs AuthZ, modelowanie zagrożeń STRIDE, zarządzanie ryzykiem oraz Zero Trust.",
        "sections": [
          {
            "heading": "1. Triada CIA, AuthN vs AuthZ oraz MFA",
            "paragraphs": [
              "Bezpieczeństwo informacji opiera się na trzech filarach: Poufności (ochrona przed nieuprawnionym ujawnieniem przez szyfrowanie i kontrolę dostępu), Integralności (ochrona przed nieautoryzowaną zmianą przez skróty i podpisy) oraz Dostępności (ciągłość działania dzięki kopiom zapasowym i redundancji).",
              "Uwierzytelnianie (AuthN) potwierdza tożsamość (hasła, klucze FIDO2/WebAuthn, certyfikaty), natomiast Autoryzacja (AuthZ) określa, do jakich zasobów masz uprawnienia (RBAC, ABAC, zasada najmniejszych uprawnień)."
            ],
            "bullets": [
              "<strong>MFA odporne na phishing:</strong> Klucze sprzętowe FIDO2/passkeys wiążą logowanie z konkretną domeną, chroniąc przed atakami proxy Adversary-in-the-Middle (AiTM).",
              "<strong>Defense in Depth (Obrona w głąb):</strong> Łącz warstwy tożsamości, segmentacji sieci, utwardzania hostów i monitoringu, aby awaria jednej warstwy nie oznaczała pełnego przejęcia."
            ],
            "code": "# Przykład: weryfikacja integralności pliku za pomocą SHA-256\nsha256sum ubuntu-server.iso"
          },
          {
            "heading": "2. Modelowanie zagrożeń STRIDE, ryzyko i Zero Trust",
            "paragraphs": [
              "Modelowanie zagrożeń porządkuje analizę systemu. Metodyka STRIDE dzieli zagrożenia na 6 kategorii: Spoofing (podszywanie się), Tampering (manipulacja danymi), Repudiation (wyparcie się działań), Information Disclosure (wyciek informacji), Denial of Service (odmowa usługi) oraz Elevation of Privilege (eskalacja uprawnień).",
              "Architektura Zero Trust odrzuca domyślne zaufanie wynikające z lokalizacji w sieci ('wewnątrz LAN/VPN') i wymaga ciągłej weryfikacji tożsamości, stanu urządzenia oraz minimalnych uprawnień przy każdym żądaniu."
            ],
            "bullets": [
              "<strong>Zarządzanie ryzykiem:</strong> Ryzyko wynika z połączenia zagrożenia, podatności i wpływu biznesowego—można je mitygować, transferować, akceptować lub unikać.",
              "<strong>Zasady Zero Trust:</strong> Weryfikuj jawnie (Verify explicitly), stosuj najmniejsze uprawnienia i zakładaj naruszenie (Assume breach)."
            ]
          }
        ],
        "warning": "Traktowanie ruchu z sieci wewnętrznej lub VPN jako z góry zaufanego ułatwia atakującemu ruch boczny po przejęciu jednej stacji roboczej.",
        "tip": "Stosuj modelowanie zagrożeń STRIDE już na etapie projektowania aplikacji—wykrycie błędu autoryzacji przed wdrożeniem jest wielokrotnie tańsze niż po incydencie."
      }
    },
    {
      "id": 9,
      "moduleId": 6,
      "ready": true,
      "en": {
        "title": "Ethical Hacking Methodology, Legal RoE, OSINT & Enumeration",
        "summary": "Authorized testing workflow: Rules of Engagement (RoE), passive OSINT, active reconnaissance, service enumeration, and actionable reporting.",
        "sections": [
          {
            "heading": "1. Authorization, Scope & Rules of Engagement (RoE)",
            "paragraphs": [
              "Ethical hacking and penetration testing always begin with explicit written authorization, clearly defined in-scope assets (domains, IP ranges, applications), and agreed Rules of Engagement (RoE) such as testing windows, permitted techniques, and emergency escalation contacts.",
              "Scanning or probing systems outside scope—or without permission—is illegal and unethical regardless of intent."
            ],
            "bullets": [
              "<strong>In-Scope vs Out-of-Scope:</strong> Verify exact CIDR blocks, subdomains, and third-party cloud/SaaS boundaries before sending a single packet.",
              "<strong>Impact & Safety:</strong> Avoid destructive actions or disruptive Denial-of-Service tests unless explicitly approved in the RoE."
            ],
            "code": "# Verify target resolution and reachability before scoping checks\ndig +short target.example.com\nping -c 2 target.example.com"
          },
          {
            "heading": "2. OSINT, Active Recon & Service Enumeration",
            "paragraphs": [
              "<strong>OSINT (Open-Source Intelligence)</strong> gathers publicly available data—such as DNS records, Certificate Transparency logs, public repositories, and exposed metadata—without touching target infrastructure directly.",
              "<strong>Enumeration</strong> probes discovered hosts and ports to identify running services, banner versions, virtual hosts, and misconfigurations that guide targeted vulnerability validation."
            ],
            "bullets": [
              "<strong>Passive vs Active Recon:</strong> Passive OSINT leaves no traffic on target servers; active port/service scans interact directly with target endpoints and appear in logs.",
              "<strong>Evidence & Reporting:</strong> Document reproduction steps, affected assets, business impact, and concrete remediation for every finding."
            ],
            "code": "# Check TLS SANs / CT-style cert details and banner/headers safely\nopenssl s_client -connect target.example.com:443 -servername target.example.com </dev/null 2>/dev/null | openssl x509 -noout -text | grep -A1 \"Subject Alternative Name\""
          }
        ],
        "warning": "Never test production systems without signed authorization and clear Rules of Engagement—even bug bounty programs enforce strict scope and rate limits.",
        "tip": "Quality enumeration beats noisy blind scanning: understanding what service is listening and how it is configured prevents false positives and missed attack paths."
      },
      "pl": {
        "title": "Metodyka etycznego hackingu, prawo/RoE, OSINT i enumeracja",
        "summary": "Praca w ramach upoważnienia: zasady RoE i zakres testów, pasywny OSINT, aktywny rekonesans, enumeracja usług i raportowanie.",
        "sections": [
          {
            "heading": "1. Upoważnienie, zakres testów i Rules of Engagement (RoE)",
            "paragraphs": [
              "Testy penetracyjne i etyczny hacking zaczynają się od pisemnej zgody, precyzyjnie określonego zakresu (domeny, zakresy IP, aplikacje) oraz zasad RoE (okna czasowe, dozwolone metody, kontakty awaryjne).",
              "Skanowanie lub testowanie celów bez zgody albo poza ustalonym zakresem jest nielegalne niezależnie od intencji."
            ],
            "bullets": [
              "<strong>Zakres (Scope):</strong> Weryfikuj dokładne adresy IP, podsieci CIDR, domeny oraz granice usług chmurowych/zewnętrznych przed rozpoczęciem działań.",
              "<strong>Bezpieczeństwo testów:</strong> Unikaj działań destrukcyjnych i testów przeciążeniowych (DoS), chyba że zostały wyraźnie zatwierdzone w RoE."
            ],
            "code": "# Podstawowa weryfikacja nazwy i osiągalności celu\ndig +short cel.example.com\nping -c 2 cel.example.com"
          },
          {
            "heading": "2. OSINT, aktywny rekonesans i enumeracja usług",
            "paragraphs": [
              "<strong>OSINT (biały wywiad)</strong> pozyskuje jawne informacje—np. rekordy DNS, wpisy certyfikatów, publiczne repozytoria czy metadane—bez wysyłania ruchu bezpośrednio do infrastruktury celu.",
              "<strong>Enumeracja</strong> bada wykryte porty i usługi, aby ustalić wersje oprogramowania, nazwy wirtualnych hostów (vhosts) oraz błędne konfiguracje wymagające dalszej weryfikacji."
            ],
            "bullets": [
              "<strong>Rekonesans pasywny vs aktywny:</strong> OSINT nie generuje ruchu do celu; skanowanie portów i usług zostawia ślad w logach i firewallach.",
              "<strong>Raportowanie podatności:</strong> Dla każdego znaleziska opisuj kroki odtworzenia, podatny zasób, wpływ biznesowy oraz zalecenia naprawcze."
            ],
            "code": "# Podgląd nazw domenowych (SAN) z certyfikatu TLS serwera\nopenssl s_client -connect cel.example.com:443 -servername cel.example.com </dev/null 2>/dev/null | openssl x509 -noout -text | grep -A1 \"Subject Alternative Name\""
          }
        ],
        "warning": "Nigdy nie testuj systemów produkcyjnych bez wyraźnego upoważnienia i zasad RoE — nawet w programach bug bounty obowiązują sztywne limity i wykluczenia.",
        "tip": "Dokładna enumeracja jest ważniejsza niż głośne skanowanie na oślep: znajomość działającej usługi i jej konfiguracji ogranicza fałszywe alarmy i pomaga znaleźć realne ścieżki ataku."
      }
    },
    {
      "id": 10,
      "moduleId": 7,
      "ready": true,
      "en": {
        "title": "Web & API Security: OWASP Top 10, SQLi, XSS, CSRF, IDOR & JWT",
        "summary": "How high-impact web and API vulnerabilities arise—Broken Access Control/IDOR, SQL Injection, XSS, CSRF, and JWT pitfalls—and how to remediate them.",
        "sections": [
          {
            "heading": "1. Broken Access Control (IDOR) & Injection (SQLi / XSS)",
            "paragraphs": [
              "<strong>Broken Access Control</strong>—including <strong>IDOR (Insecure Direct Object Reference)</strong>—occurs when an endpoint accesses a resource by ID (such as `/api/invoices/1042`) without verifying that the authenticated user is authorized to view or modify that specific record.",
              "<strong>SQL Injection (SQLi)</strong> happens when untrusted input alters SQL syntax; <strong>Cross-Site Scripting (XSS)</strong> happens when untrusted data is rendered into HTML/JS without context-aware encoding or sanitization."
            ],
            "bullets": [
              "<strong>Fix IDOR / Access Control:</strong> Enforce server-side object-level authorization checks on every request (never rely on hidden UI buttons or client IDs).",
              "<strong>Fix SQLi & XSS:</strong> Use parameterized queries for SQL and contextual output encoding + strong Content Security Policy (CSP) for HTML/JS."
            ],
            "code": "# Safe parameterized query example (Node.js / pg style)\nawait db.query('SELECT id, email FROM users WHERE id = $1 AND tenant_id = $2', [userId, tenantId]);"
          },
          {
            "heading": "2. CSRF, Authentication & JWT Token Pitfalls",
            "paragraphs": [
              "<strong>CSRF (Cross-Site Request Forgery)</strong> tricks a victim's browser into sending an unwanted state-changing request to an application where the user already has an active session cookie.",
              "<strong>JWT (JSON Web Tokens)</strong> carry claims in Base64URL-encoded segments—they are encoded, not encrypted. Accepting `alg: none`, weak signing secrets, missing expiration (`exp`), or storing sensitive tokens insecurely creates serious auth flaws."
            ],
            "bullets": [
              "<strong>CSRF Defenses:</strong> Use `SameSite=Lax` or `Strict` cookies, anti-CSRF tokens for state changes, and require explicit authorization headers where appropriate.",
              "<strong>JWT Hardening:</strong> Explicitly allow only strong asymmetric/HMAC algorithms (e.g., RS256/ES256), validate `iss`, `aud`, and `exp`, and keep lifetimes short."
            ]
          }
        ],
        "warning": "Base64 / JWT payloads are easily decoded by anyone—never put secrets, passwords, or sensitive PII inside a JWT payload.",
        "tip": "Always test authorization by switching accounts/roles on the same endpoint: authentication proves who you are, while authorization proves what you own."
      },
      "pl": {
        "title": "Bezpieczeństwo Web i API: OWASP Top 10, SQLi, XSS, CSRF, IDOR i JWT",
        "summary": "Mechanika kluczowych podatności webowych i API—Broken Access Control / IDOR, SQL Injection, XSS, CSRF oraz błędy JWT—i sposoby skutecznej naprawy.",
        "sections": [
          {
            "heading": "1. Błędy kontroli dostępu (IDOR) oraz wstrzykiwanie (SQLi / XSS)",
            "paragraphs": [
              "<strong>Broken Access Control</strong>—w tym <strong>IDOR (Insecure Direct Object Reference)</strong>—występuje wtedy, gdy aplikacja lub API pobiera zasób po identyfikatorze (np. `/api/faktury/1042`), ale nie sprawdza po stronie serwera, czy zalogowany użytkownik ma prawo do tego konkretnego rekordu.",
              "<strong>SQL Injection (SQLi)</strong> wynika ze sklejania zapytań SQL z nieufnymi danymi, a <strong>Cross-Site Scripting (XSS)</strong> z osadzania danych wejściowych w odpowiedzi HTML/JS bez właściwego kodowania kontekstowego."
            ],
            "bullets": [
              "<strong>Naprawa IDOR i dostępu:</strong> Weryfikuj uprawnienia do konkretnego obiektu po stronie serwera przy każdym żądaniu (nie ufaj ukrytym przyciskom w interfejsie).",
              "<strong>Naprawa SQLi i XSS:</strong> Stosuj zapytania parametryzowane do bazy danych oraz kodowanie wyjścia odpowiednie dla kontekstu i politykę CSP."
            ],
            "code": "# Bezpieczne zapytanie parametryzowane z kontrolą zakresu (tenant_id)\nawait db.query('SELECT id, email FROM users WHERE id = $1 AND tenant_id = $2', [userId, tenantId]);"
          },
          {
            "heading": "2. CSRF, uwierzytelnianie i pułapki tokenów JWT",
            "paragraphs": [
              "<strong>CSRF (Cross-Site Request Forgery)</strong> zmusza przeglądarkę zalogowanego użytkownika do wysłania niepożądanego żądania zmieniającego stan z użyciem automatycznie dołączanych ciasteczek sesyjnych.",
              "<strong>JWT (JSON Web Tokens)</strong> są zakodowane w Base64URL, a nie zaszyfrowane. Błędy takie jak akceptowanie `alg: none`, słabe klucze podpisu, brak weryfikacji daty ważności (`exp`) czy zbyt długi czas życia tokenu prowadzą do przejęcia kont."
            ],
            "bullets": [
              "<strong>Ochrona przed CSRF:</strong> Używaj flagi `SameSite=Lax` lub `Strict` dla ciasteczek, tokenów anty-CSRF przy akcjach zmieniających stan oraz odpowiednich nagłówków.",
              "<strong>Bezpieczny JWT:</strong> Na sztywno wymuszaj dozwolony algorytm podpisu, sprawdzaj `iss`, `aud` oraz `exp` i stosuj krótkie czasy życia tokenów."
            ]
          }
        ],
        "warning": "Zawartość ładunku (payload) tokenu JWT w Base64URL każdy może łatwo odczytać — nigdy nie umieszczaj w nim haseł, kluczy ani wrażliwych danych.",
        "tip": "Testując kontrolę dostępu, zawsze sprawdzaj ten sam endpoint z perspektywy innego użytkownika lub niższej roli — samo zalogowanie nie oznacza jeszcze prawa do cudzego zasobu."
      }
    },
    {
      "id": 11,
      "moduleId": 8,
      "ready": true,
      "en": {
        "title": "Network Security: Segmentation, Firewalls, IDS/IPS, VPN & Wireless",
        "summary": "Securing network perimeters and internal traffic: VLAN segmentation, stateful firewalls, IDS/IPS, WireGuard/IPsec VPNs, and WPA3.",
        "sections": [
          {
            "heading": "1. Network Segmentation, Firewalls & IDS/IPS",
            "paragraphs": [
              "Flat networks let attackers move laterally easily once a single host is compromised. <strong>Segmentation</strong> (via VLANs, subnets, and firewall/security-group policies) separates workstations, servers, DMZ services, management interfaces, and IoT devices.",
              "<strong>Stateful firewalls</strong> track connection state, while <strong>IDS/IPS</strong> (Intrusion Detection / Prevention Systems) inspect traffic for signatures, protocol anomalies, or behavioral indicators."
            ],
            "bullets": [
              "<strong>Default Deny:</strong> Block traffic by default and explicitly allow only required source IP, destination IP, protocol, and port.",
              "<strong>DMZ & Management Isolation:</strong> Place public-facing reverse proxies/web servers in a DMZ and isolate admin/BMC/IPMI interfaces on restricted management networks."
            ],
            "code": "# Example: check UFW firewall status and rules on Linux\nsudo ufw status verbose"
          },
          {
            "heading": "2. VPNs (WireGuard / IPsec) & Wi-Fi Security (WPA3)",
            "paragraphs": [
              "<strong>VPNs</strong> create encrypted tunnels over untrusted networks. Modern protocols like <strong>WireGuard</strong> and properly configured <strong>IPsec</strong> provide strong authenticated encryption for site-to-site and remote access.",
              "For wireless networks, prefer <strong>WPA3-Personal (SAE)</strong> or <strong>WPA3-Enterprise (802.1X / EAP-TLS)</strong> over legacy WPA2-TKIP or open guest networks without client isolation."
            ],
            "bullets": [
              "<strong>Zero-Trust / MFA on Remote Access:</strong> Combine VPN/ZTNA gateways with MFA and device posture checks rather than relying on network access alone."
            ]
          }
        ],
        "warning": "Avoid leaving default `ALLOW ANY ANY` firewall rules or exposing management panels (SSH, RDP, databases, hypervisor UIs) directly to the internet.",
        "tip": "Map your critical assets and data flows first—you cannot segment or monitor a network whose boundaries and trust zones are unclear."
      },
      "pl": {
        "title": "Bezpieczeństwo sieci: segmentacja, firewalle, IDS/IPS, VPN i Wi-Fi",
        "summary": "Ochrona sieci i ruchu wewnętrznego: segmentacja VLAN, zapory stanowe, IDS/IPS, tunele VPN (WireGuard/IPsec) oraz standard WPA3.",
        "sections": [
          {
            "heading": "1. Segmentacja sieci, zapory sieciowe (Firewall) i IDS/IPS",
            "paragraphs": [
              "Płaska sieć ułatwia atakującemu ruch boczny po przejęciu pojedynczego komputera. <strong>Segmentacja</strong> (za pomocą VLAN-ów, podsieci i reguł firewalla) oddziela stacje robocze, serwery, strefę DMZ, sieci zarządzania oraz urządzenia IoT.",
              "<strong>Zapory stanowe (stateful firewall)</strong> śledzą stan połączeń, a systemy <strong>IDS/IPS</strong> analizują ruch pod kątem sygnatur, anomalii protokołów i zachowań."
            ],
            "bullets": [
              "<strong>Domyślna odmowa (Default Deny):</strong> Blokuj ruch domyślnie i zezwalaj wyłącznie na ściśle potrzebne adresy źródłowe, docelowe, protokoły i porty.",
              "<strong>Strefa DMZ i sieć zarządzania:</strong> Wystawiane usługi publikuj w DMZ, a panele administracyjne i interfejsy zarządzania (BMC/IPMI) trzymaj w odizolowanej sieci."
            ],
            "code": "# Sprawdzenie stanu i reguł zapory UFW w Linuxie\nsudo ufw status verbose"
          },
          {
            "heading": "2. Tunele VPN (WireGuard / IPsec) i bezpieczeństwo sieci Wi-Fi (WPA3)",
            "paragraphs": [
              "<strong>Sieci VPN</strong> tworzą szyfrowane tunele przez niezaufane sieci. Nowoczesne rozwiązania takie jak <strong>WireGuard</strong> oraz poprawnie skonfigurowany <strong>IPsec</strong> zapewniają silne szyfrowanie i uwierzytelnianie.",
              "W sieciach bezprzewodowych stosuj <strong>WPA3-Personal (SAE)</strong> lub <strong>WPA3-Enterprise (802.1X / EAP-TLS)</strong> zamiast przestarzałego WPA2-TKIP oraz włączaj izolację klientów na sieciach gościnnych."
            ],
            "bullets": [
              "<strong>Dodatkowe warstwy weryfikacji:</strong> Łącz dostęp zdalny (VPN / ZTNA) z MFA oraz kontrolą stanu urządzenia końcowego."
            ]
          }
        ],
        "warning": "Nie zostawiaj szerokich reguł zezwalających na cały ruch (`ALLOW ANY`) ani nie wystawiaj usług administracyjnych (SSH, RDP, bazy danych, panele zarządzania) bezpośrednio do internetu.",
        "tip": "Najpierw narysuj mapę kluczowych zasobów i przepływów danych — skuteczna segmentacja i monitoring zaczynają się od jasnego podziału na strefy zaufania."
      }
    },
    {
      "id": 12,
      "moduleId": 9,
      "ready": true,
      "en": {
        "title": "Security Operations (SOC): SIEM, Log Correlation, EDR/XDR & Incident Response",
        "summary": "Blue Team operations: log ingestion and correlation in SIEM, EDR telemetry, MITRE ATT&CK mapping, and the 6-phase Incident Response lifecycle.",
        "sections": [
          {
            "heading": "1. SIEM Log Correlation, EDR/XDR & Alert Triage",
            "paragraphs": [
              "A <strong>SIEM</strong> collects and normalizes logs from firewalls, identity providers (AD/Entra ID), DNS, proxies, and servers to correlate multi-step attack chains (for example, impossible-travel login followed by mailbox forwarding rule creation).",
              "<strong>EDR/XDR</strong> monitors endpoint process trees, command-line arguments, registry/file modifications, and network sockets in real time—allowing analysts to isolate compromised hosts immediately."
            ],
            "bullets": [
              "<strong>Triage Questions:</strong> Who (account/privilege), What (binary/command-line/hash), Where (host/IP), When (timeline), and Why (legitimate admin activity vs anomaly).",
              "<strong>MITRE ATT&CK:</strong> Standard taxonomy of adversary Tactics (Initial Access, Persistence, Lateral Movement) and Techniques (e.g., T1059 Command and Scripting Interpreter)."
            ]
          },
          {
            "heading": "2. Incident Response (PICERL Lifecycle)",
            "paragraphs": [
              "Structured incident handling follows six phases: <strong>Preparation</strong>, <strong>Identification</strong>, <strong>Containment</strong> (short-term host/account isolation + long-term segmentation), <strong>Eradication</strong> (removing persistence, malware, and closing root-cause flaws), <strong>Recovery</strong> (clean rebuild/restore + monitoring), and <strong>Lessons Learned</strong>."
            ],
            "bullets": [
              "<strong>Containment Caution:</strong> Never tip off an active intruder by deleting accounts prematurely before scoping all compromised credentials and persistence mechanisms."
            ]
          }
        ],
        "warning": "Rebooting or wiping an infected host before capturing volatile evidence (memory/network state) destroys critical forensic artifacts and may trigger destructive payloads.",
        "tip": "Document every action with UTC timestamps during an incident—accurate timelines are essential for root-cause analysis and post-incident review."
      },
      "pl": {
        "title": "Operacje bezpieczeństwa (SOC): SIEM, korelacja logów, EDR/XDR i Incident Response",
        "summary": "Praca zespołu Blue Team: zbieranie i korelacja logów w SIEM, telemetria EDR, mapowanie MITRE ATT&CK oraz cykl reagowania na incydenty PICERL.",
        "sections": [
          {
            "heading": "1. Korelacja logów w SIEM, EDR/XDR i triage alertów",
            "paragraphs": [
              "System <strong>SIEM</strong> gromadzi i normalizuje logi z firewalli, systemów tożsamości (AD/Entra ID), DNS, proxy i serwerów, aby wykrywać wieloetapowe łańcuchy ataku (np. nietypowe logowanie z obcego kraju, a chwilę później utworzenie reguły przekierowania poczty).",
              "<strong>EDR/XDR</strong> obserwuje na bieżąco drzewa procesów, argumenty linii poleceń, zmiany w rejestrze/plikach oraz połączenia sieciowe na stacjach końcowych, umożliwiając natychmiastową izolację zainfekowanego hosta."
            ],
            "bullets": [
              "<strong>Pytania podczas triage:</strong> Kto (konto/uprawnienia), Co (plik/linia poleceń/hash), Gdzie (host/IP), Kiedy (oś czasu) oraz Dlaczego (planowana praca admina czy anomalia).",
              "<strong>MITRE ATT&CK:</strong> Wspólna baza taktyk (Initial Access, Persistence, Lateral Movement) i technik atakujących (np. T1059 Command and Scripting Interpreter)."
            ]
          },
          {
            "heading": "2. Reagowanie na incydenty (Cykl PICERL)",
            "paragraphs": [
              "Uporządkowana obsługa incydentu obejmuje 6 etapów: <strong>Przygotowanie (Preparation)</strong>, <strong>Identyfikację (Identification)</strong>, <strong>Powstrzymanie (Containment)</strong> (izolacja hosta/konta), <strong>Usunięcie (Eradication)</strong> (usunięcie mechanizmów przetrwania i luki źródłowej), <strong>Odtworzenie (Recovery)</strong> oraz <strong>Wnioski (Lessons Learned)</strong>."
            ],
            "bullets": [
              "<strong>Ostrożność przy Containment:</strong> Zanim zresetujesz pojedyncze hasło, ustal pełny zakres przejętych kont i metod utrzymania dostępu (persistence), aby nie spłoszyć atakującego."
            ]
          }
        ],
        "warning": "Restart lub przeinstalowanie zainfekowanego systemu przed zabezpieczeniem danych ulotnych (RAM, aktywne połączenia) niszczy kluczowe dowody śledcze.",
        "tip": "Podczas incydentu zapisuj każdą czynność ze znacznikiem czasu w UTC — spójna oś czasu ułatwia ustalenie wektora wejścia i raport końcowy."
      }
    },
    {
      "id": 13,
      "moduleId": 10,
      "ready": true,
      "en": {
        "title": "Digital Forensics (DFIR) & Malware Analysis Foundations",
        "summary": "Evidence preservation, Order of Volatility (RFC 3227), chain of custody, and safe static vs dynamic malware triage.",
        "sections": [
          {
            "heading": "1. Order of Volatility & Evidence Integrity",
            "paragraphs": [
              "Digital evidence vanishes quickly. Following RFC 3227, collect from most volatile to least volatile: CPU registers/cache → RAM (running processes, network sockets, decrypted keys) → swap/pagefile → disk images → remote logs and backups.",
              "Always acquire forensic images onto clean media, compute cryptographic hashes (SHA-256) immediately, and analyze read-only copies rather than original evidence."
            ],
            "bullets": [
              "<strong>Chain of Custody:</strong> Log who collected, transferred, stored, or analyzed each artifact, with timestamps and SHA-256 hashes."
            ]
          },
          {
            "heading": "2. Safe Static & Dynamic Malware Triage",
            "paragraphs": [
              "<strong>Static analysis</strong> inspects a suspicious binary without executing it—checking file type/magic bytes, SHA-256 hashes, printable strings, imported DLL/API functions, PE sections, and high entropy (indicating packing/encryption).",
              "<strong>Dynamic analysis</strong> executes the sample inside an isolated, snapshot-backed VM with fake/monitored network services to observe file writes, registry persistence, and C2 traffic."
            ],
            "code": "# Basic safe static inspection commands on Linux\nfile suspicious.bin\nsha256sum suspicious.bin\nstrings -n 6 suspicious.bin | head -n 30"
          }
        ],
        "warning": "Never detonate unknown samples on a host connected to your real LAN, shared folders, or bridged corporate/home internet.",
        "tip": "High section entropy (close to 8.0) combined with minimal imports often signals a packed or obfuscated executable."
      },
      "pl": {
        "title": "Informatyka śledcza (DFIR) i podstawy analizy malware",
        "summary": "Zabezpieczanie dowodów, kolejność ulotności danych (RFC 3227), łańcuch dowodowy oraz bezpieczna analiza statyczna i dynamiczna malware.",
        "sections": [
          {
            "heading": "1. Kolejność ulotności danych (Order of Volatility) i integralność",
            "paragraphs": [
              "Dane cyfrowe znikają bardzo szybko. Zgodnie z RFC 3227 zabezpieczamy je od najbardziej do najmniej ulotnych: rejestry/cache CPU → pamięć RAM (aktywne procesy, gniazda sieciowe, klucze w pamięci) → plik wymiany → obrazy dysków → logi zdalne i kopie zapasowe.",
              "Twórz kopie binarne na czystych nośnikach, natychmiast obliczaj skróty SHA-256 i prowadź analizę wyłącznie na kopii roboczej."
            ],
            "bullets": [
              "<strong>Chain of Custody (Łańcuch dowodowy):</strong> Dokumentuj kto, kiedy i w jakim celu zabezpieczał, przekazywał lub badał dany dowód wraz z jego sumą SHA-256."
            ]
          },
          {
            "heading": "2. Bezpieczna analiza statyczna i dynamiczna malware",
            "paragraphs": [
              "<strong>Analiza statyczna</strong> bada podejrzany plik bez jego uruchamiania: sprawdza typ pliku i bajty magiczne, hash SHA-256, czytelne ciągi znaków (`strings`), importowane funkcje API/DLL oraz entropię sekcji (wysoka entropia sugeruje pakowanie lub szyfrowanie).",
              "<strong>Analiza dynamiczna</strong> polega na uruchomieniu próbki w odizolowanej maszynie wirtualnej ze snapshotem i symulowaną siecią, aby zaobserwować tworzone pliki, wpisy autostartu i ruch C2."
            ],
            "code": "# Podstawowe polecenia bezpiecznej analizy statycznej w Linuxie\nfile podejrzany.bin\nsha256sum podejrzany.bin\nstrings -n 6 podejrzany.bin | head -n 30"
          }
        ],
        "warning": "Nigdy nie uruchamiaj podejrzanych plików na komputerze podłączonym do domowej/firmowej sieci ani z włączonymi folderami współdzielonymi VM.",
        "tip": "Wysoka entropia sekcji pliku (bliska 8.0) połączona z małą liczbą zwykłych importów często wskazuje na spakowany lub zaciemniony plik wykonywalny."
      }
    },
    {
      "id": 14,
      "moduleId": 11,
      "ready": true,
      "en": {
        "title": "Cloud, Containers & DevSecOps Security (AWS/Azure/GCP, IAM, Kubernetes)",
        "summary": "Shared Responsibility Model, cloud IAM least privilege, public storage pitfalls, container hardening, and CI/CD pipeline security.",
        "sections": [
          {
            "heading": "1. Shared Responsibility & Cloud IAM",
            "paragraphs": [
              "Cloud providers secure security <em>of</em> the cloud (physical data centers, hypervisors, global network), while customers remain responsible for security <em>in</em> the cloud (IAM identities, data encryption, security groups, OS patches, and application code).",
              "In cloud environments, <strong>Identity is the new perimeter</strong>: overly broad IAM roles (`*` wildcards), long-lived static access keys, and public object storage buckets (S3/Blob/GCS) are leading causes of cloud breaches."
            ],
            "bullets": [
              "<strong>Short-Lived Credentials:</strong> Prefer temporary IAM roles / OIDC federation over hardcoded static API keys.",
              "<strong>IMDSv2 & Metadata Protection:</strong> Require IMDSv2 on cloud VMs to mitigate SSRF-based credential theft."
            ]
          },
          {
            "heading": "2. Container & DevSecOps Security",
            "paragraphs": [
              "Containers are not full security sandboxes by default. Build minimal images, run processes as non-root users, drop unnecessary Linux capabilities, and scan images + dependencies (SBOM / SCA) in CI/CD before deployment."
            ],
            "code": "# Dockerfile hardening essentials\nFROM python:3.12-slim\nRUN useradd -r -u 10001 appuser\nUSER appuser"
          }
        ],
        "warning": "Never grant wildcard permissions (`Action: \"*\"`, `Resource: \"*\"`) in production IAM policies or leave storage buckets publicly readable.",
        "tip": "Integrate secret scanning, SAST, and dependency vulnerability checks directly into pull-request CI pipelines so flaws are caught before merge."
      },
      "pl": {
        "title": "Bezpieczeństwo chmury, kontenerów i DevSecOps (AWS/Azure/GCP, IAM, Kubernetes)",
        "summary": "Model współdzielonej odpowiedzialności, zasada najmniejszych uprawnień w IAM, zabezpieczanie kontenerów oraz automatyzacja DevSecOps w CI/CD.",
        "sections": [
          {
            "heading": "1. Model współdzielonej odpowiedzialności i Cloud IAM",
            "paragraphs": [
              "Dostawca chmury odpowiada za bezpieczeństwo <em>samej chmury</em> (centra danych, sprzęt, hipernadzorcy), natomiast klient odpowiada za bezpieczeństwo <em>w chmurze</em> (tożsamości IAM, szyfrowanie danych, reguły sieciowe, aktualizacje systemów i kod aplikacji).",
              "W chmurze <strong>tożsamość jest nowym perymetrem</strong>: zbyt szerokie uprawnienia IAM (`*`), długowieczne statyczne klucze dostępu oraz publiczne zasobniki danych (S3 / Blob / GCS) to najczęstsze przyczyny wycieków."
            ],
            "bullets": [
              "<strong>Krótkowieczne poświadczenia:</strong> Stosuj tymczasowe role IAM i federację OIDC zamiast statycznych kluczy API.",
              "<strong>Ochrona metadanych (IMDSv2):</strong> Wymuszaj IMDSv2 na instancjach chmurowych, aby ograniczyć skutki podatności SSRF."
            ]
          },
          {
            "heading": "2. Bezpieczeństwo kontenerów i DevSecOps",
            "paragraphs": [
              "Kontener domyślnie współdzieli jądro hosta. Używaj minimalnych obrazów bazowych, uruchamiaj aplikację jako użytkownik bez uprawnień `root`, ograniczaj uprawnienia (Linux capabilities) i skanuj obrazy oraz zależności w pipeline CI/CD."
            ],
            "code": "# Podstawowy hardening obrazu w Dockerfile\nFROM python:3.12-slim\nRUN useradd -r -u 10001 appuser\nUSER appuser"
          }
        ],
        "warning": "Nie nadawaj uprawnień typu `*` (`Action: \"*\"`, `Resource: \"*\"`) w produkcyjnych politykach IAM ani nie zostawiaj publicznych bucketów z danymi.",
        "tip": "Włącz automatyczne skanowanie sekretów, analizę statyczną (SAST) i kontrolę zależności już na etapie Pull Requesta w CI/CD."
      }
    },
    {
      "id": 15,
      "moduleId": 12,
      "ready": true,
      "en": {
        "title": "Cryptography, PKI, TLS Certificates & Key Management",
        "summary": "Practical applied cryptography: AEAD symmetric encryption (AES-GCM), asymmetric RSA/ECC, password hashing (Argon2id), X.509 PKI, and key lifecycle.",
        "sections": [
          {
            "heading": "1. Symmetric vs Asymmetric Encryption & Hashing",
            "paragraphs": [
              "<strong>Symmetric encryption</strong> uses one shared secret key for fast bulk data protection—use authenticated modes like <strong>AES-256-GCM</strong> or <strong>ChaCha20-Poly1305</strong> (which guarantee both confidentiality and integrity).",
              "<strong>Asymmetric cryptography</strong> (RSA, ECDSA, Ed25519, X25519) uses a public/private key pair for digital signatures and key exchange. <strong>Cryptographic hashes</strong> (SHA-256) are one-way digests; for passwords, always use slow, salted memory-hard algorithms like <strong>Argon2id</strong> or <strong>bcrypt</strong>."
            ],
            "bullets": [
              "<strong>Never Roll Your Own Crypto:</strong> Rely on vetted libraries and modern protocols (TLS 1.3) rather than custom ciphers or ECB mode."
            ]
          },
          {
            "heading": "2. Public Key Infrastructure (PKI), X.509 & Key Management",
            "paragraphs": [
              "<strong>PKI</strong> binds public keys to domain or device identities via digitally signed <strong>X.509 certificates</strong> issued by trusted Certificate Authorities (CAs). Modern setups automate short-lived TLS certificate issuance and renewal (ACME / Let's Encrypt) and store private keys in HSMs or cloud KMS."
            ],
            "code": "# Generate a modern Ed25519 SSH key pair\nssh-keygen -t ed25519 -C \"analyst@lab\""
          }
        ],
        "warning": "Never store passwords with plain MD5, SHA-1, or unsalted SHA-256, and never reuse nonces/IVs with the same AES-GCM key.",
        "tip": "Separate encryption keys from encrypted data and automate certificate/key rotation so expired certs never cause outages."
      },
      "pl": {
        "title": "Kryptografia, PKI, certyfikaty TLS i zarządzanie kluczami",
        "summary": "Praktyczna kryptografia stosowana: szyfrowanie symetryczne AEAD (AES-GCM), asymetryczne RSA/ECC, hashowanie haseł (Argon2id), PKI X.509 i cykl życia kluczy.",
        "sections": [
          {
            "heading": "1. Szyfrowanie symetryczne, asymetryczne oraz funkcje skrótu",
            "paragraphs": [
              "<strong>Szyfrowanie symetryczne</strong> używa jednego wspólnego klucza do szybkiego szyfrowania dużych ilości danych — stosuj tryby uwierzytelnione (AEAD), takie jak <strong>AES-256-GCM</strong> lub <strong>ChaCha20-Poly1305</strong>, które zapewniają jednocześnie poufność i integralność.",
              "<strong>Kryptografia asymetryczna</strong> (RSA, ECDSA, Ed25519, X25519) wykorzystuje parę klucz publiczny/prywatny do podpisów cyfrowych i uzgadniania kluczy. <strong>Skróty kryptograficzne</strong> (SHA-256) są jednokierunkowe; do przechowywania haseł używaj wyłącznie algorytmów z solą, takich jak <strong>Argon2id</strong> lub <strong>bcrypt</strong>."
            ],
            "bullets": [
              "<strong>Nie twórz własnych algorytmów:</strong> Korzystaj ze sprawdzonych bibliotek i aktualnych protokołów (TLS 1.3), unikając przestarzałego trybu ECB."
            ]
          },
          {
            "heading": "2. Infrastruktura klucza publicznego (PKI), X.509 i zarządzanie kluczami",
            "paragraphs": [
              "<strong>PKI</strong> wiąże klucz publiczny z tożsamością domeny lub urządzenia za pomocą podpisanych <strong>certyfikatów X.509</strong> wydawanych przez zaufane urzędy certyfikacji (CA). W praktyce stosuj automatyczne odnawianie certyfikatów (ACME) oraz bezpieczne przechowywanie kluczy prywatnych w KMS lub HSM."
            ],
            "code": "# Generowanie nowoczesnej pary kluczy SSH Ed25519\nssh-keygen -t ed25519 -C \"analyst@lab\""
          }
        ],
        "warning": "Nigdy nie przechowuj haseł użytkowników jako zwykłe MD5, SHA-1 ani czyste SHA-256 bez soli i dedykowanej funkcji KDF (Argon2id/bcrypt).",
        "tip": "Oddzielaj klucze szyfrujące od zaszyfrowanych danych i automatyzuj rotację certyfikatów TLS, aby uniknąć awarii przez wygasły certyfikat."
      }
    },
    {
      "id": 16,
      "moduleId": 16,
      "ready": true,
      "en": {
        "title": "Advanced Security, Essential Tools, Certifications, Labs & Career Plan",
        "summary": "Completing the 2027 roadmap: AI/LLM & Supply Chain risks, Red/Blue/Purple teaming, home lab portfolio projects, certifications, and career paths.",
        "sections": [
          {
            "heading": "1. AI/LLM Security, Supply Chain & Red/Blue/Purple Teams",
            "paragraphs": [
              "Modern security practitioners also defend AI-enabled systems against <strong>prompt injection</strong>, insecure tool/plugin execution, sensitive training/RAG data leakage, and software <strong>supply chain</strong> compromises (malicious packages, compromised CI/CD runners).",
              "<strong>Red Teams</strong> emulate real-world adversaries, <strong>Blue Teams</strong> detect, defend, and respond, and <strong>Purple Teams</strong> collaborate directly to turn offensive findings into verified SIEM/EDR detections."
            ],
            "bullets": [
              "<strong>Core Toolchain:</strong> Wireshark, tcpdump, Nmap, Burp Suite, Suricata/Zeek, Sysmon, Splunk/Elastic/Wazuh, YARA, CyberChef, and Git."
            ]
          },
          {
            "heading": "2. Hands-On Home Lab Portfolio & Career Roadmap",
            "paragraphs": [
              "Hiring managers value demonstrable hands-on projects over passive reading. Build a compact home lab (VirtualBox/Proxmox) with an Active Directory domain, Linux web server, pfSense/OPNsense firewall, and a SIEM (Wazuh/Elastic) collecting Sysmon and auth logs.",
              "Document 3–4 reproducible lab write-ups on GitHub: network packet analysis, Active Directory hardening + detection rules, web vulnerability remediation, and an incident response walkthrough."
            ],
            "bullets": [
              "<strong>Entry & Intermediate Certifications:</strong> CompTIA Security+, Network+, Blue Team Level 1 (BTL1), eJPT / PNPT, and vendor cloud security fundamentals."
            ]
          }
        ],
        "warning": "Collecting certificates without practical troubleshooting, Linux/Windows fluency, and clear communication skills will stall technical interviews.",
        "tip": "Pick one primary track first (SOC/Blue Team, AppSec, Cloud Security, or Pentesting), build 3 documented lab projects in that domain, and practice explaining both the attack and the fix."
      },
      "pl": {
        "title": "Zaawansowane tematy, narzędzia, certyfikaty, projekty lab i ścieżki kariery",
        "summary": "Domknięcie ścieżki 2027: bezpieczeństwo AI/LLM i łańcucha dostaw, Red/Blue/Purple Team, projekty w domowym labie, certyfikaty oraz plan kariery.",
        "sections": [
          {
            "heading": "1. Bezpieczeństwo AI/LLM, łańcuch dostaw i zespoły Red/Blue/Purple",
            "paragraphs": [
              "Współcześni specjaliści zabezpieczają także systemy AI przed atakami <strong>prompt injection</strong>, niekontrolowanym wywoływaniem narzędzi przez modele, wyciekiem danych z baz wiedzy (RAG) oraz atakami na <strong>łańcuch dostaw oprogramowania</strong> (zainfekowane biblioteki i środowiska CI/CD).",
              "<strong>Red Team</strong> symuluje działania realnych atakujących, <strong>Blue Team</strong> wykrywa zagrożenia i broni infrastruktury, a <strong>Purple Team</strong> łączy oba podejścia, przekładając scenariusze ataku na skuteczne reguły detekcji."
            ],
            "bullets": [
              "<strong>Kluczowe narzędzia:</strong> Wireshark, tcpdump, Nmap, Burp Suite, Suricata/Zeek, Sysmon, Wazuh/Elastic/Splunk, YARA, CyberChef oraz Git."
            ]
          },
          {
            "heading": "2. Domowy lab, portfolio projektowe i ścieżka kariery",
            "paragraphs": [
              "W rekrutacji najbardziej liczą się udokumentowane umiejętności praktyczne. Zbuduj własny lab (VirtualBox / Proxmox) z kontrolerem domeny Active Directory, serwerem Linux, zaporą OPNsense/pfSense oraz systemem SIEM (np. Wazuh lub Elastic) zbierającym logi Sysmon i autoryzacji.",
              "Opublikuj na GitHubie 3–4 czytelne raporty z własnych ćwiczeń: analizę ruchu sieciowego PCAP, detekcję ataków w AD, naprawę luk aplikacji webowej oraz pełny scenariusz Incident Response."
            ],
            "bullets": [
              "<strong>Popularne certyfikaty:</strong> CompTIA Security+, Network+, Blue Team Level 1 (BTL1), eJPT / PNPT oraz certyfikacje bezpieczeństwa chmury."
            ]
          }
        ],
        "warning": "Same certyfikaty bez praktycznej znajomości Linuxa, Windowsa, sieci i umiejętności jasnego opisania problemu nie wystarczą podczas rozmowy technicznej.",
        "tip": "Wybierz jedną główną specjalizację na start (SOC/Blue Team, AppSec, Cloud Security lub Pentesting), zrealizuj 3 udokumentowane projekty w labie i ćwicz tłumaczenie zarówno mechanizmu ataku, jak i sposobu obrony."
      }
    }
  ],
  "ports": [
    {
      "port": "20 / 21",
      "proto": "TCP",
      "service": "FTP (File Transfer Protocol)",
      "en": {
        "desc": "Legacy file transfer protocol transmitting credentials and data in plaintext.",
        "sec": "Replace with SFTP (over SSH, port 22) or FTPS; disable anonymous login."
      },
      "pl": {
        "desc": "Przestarzały protokół przesyłania plików wysyłający hasła i dane otwartym tekstem.",
        "sec": "Zastąp przez SFTP (po SSH, port 22) lub FTPS; wyłącz logowanie anonimowe."
      }
    },
    {
      "port": "22",
      "proto": "TCP",
      "service": "SSH / SFTP / SCP",
      "en": {
        "desc": "Encrypted remote administration shell and secure file transfer.",
        "sec": "Use Ed25519 SSH keys, disable root login (`PermitRootLogin no`), disable password auth, restrict source IPs."
      },
      "pl": {
        "desc": "Szyfrowana zdalna powłoka administracyjna oraz bezpieczny transfer plików.",
        "sec": "Używaj kluczy Ed25519, wyłącz logowanie roota (`PermitRootLogin no`) i hasła, ogranicz źródłowe IP."
      }
    },
    {
      "port": "23",
      "proto": "TCP",
      "service": "Telnet",
      "en": {
        "desc": "Unencrypted remote terminal — every keystroke and password is visible on the network.",
        "sec": "Disable completely everywhere and migrate to SSH."
      },
      "pl": {
        "desc": "Nieszyfrowany zdalny terminal — każdy znak i hasło widać w sieci otwartym tekstem.",
        "sec": "Wyłącz całkowicie wszędzie i zastąp protokołem SSH."
      }
    },
    {
      "port": "25 / 465 / 587",
      "proto": "TCP",
      "service": "SMTP (Email Routing & Submission)",
      "en": {
        "desc": "25 relays mail between servers; 587/465 handle authenticated client mail submission.",
        "sec": "Enforce STARTTLS/TLS, SPF, DKIM, and DMARC (`p=reject`) to prevent domain spoofing."
      },
      "pl": {
        "desc": "25 służy do przekazywania poczty między serwerami; 587/465 do uwierzytelnionej wysyłki przez klientów.",
        "sec": "Wymuszaj TLS oraz konfiguruj SPF, DKIM i DMARC (`p=reject`), aby chronić domenę przed podszywaniem."
      }
    },
    {
      "port": "53",
      "proto": "UDP / TCP",
      "service": "DNS (Domain Name System)",
      "en": {
        "desc": "Resolves domain names to IP addresses (UDP for standard queries; TCP for zone transfers & large responses).",
        "sec": "Block unauthorized zone transfers (AXFR), enable DNSSEC, use DoH/DoT, and monitor DNS logs for C2/tunneling."
      },
      "pl": {
        "desc": "Tłumaczy nazwy domen na adresy IP (UDP dla zwykłych zapytań; TCP dla transferów stref i dużych odpowiedzi).",
        "sec": "Blokuj nieautoryzowane transfery stref (AXFR), wdrażaj DNSSEC, używaj DoH/DoT i monitoruj logi DNS."
      }
    },
    {
      "port": "67 / 68",
      "proto": "UDP",
      "service": "DHCP (Dynamic Host Configuration Protocol)",
      "en": {
        "desc": "Automatically assigns IP addresses, subnet masks, default gateways, and DNS servers (DORA process).",
        "sec": "Enable DHCP Snooping on managed switches to block rogue DHCP servers."
      },
      "pl": {
        "desc": "Automatycznie przydziela adresy IP, maski, bramy domyślne i serwery DNS (proces DORA).",
        "sec": "Włącz DHCP Snooping na przełącznikach zarządzalnych, aby zablokować fałszywe serwery DHCP."
      }
    },
    {
      "port": "80 / 443",
      "proto": "TCP (443 also UDP/QUIC)",
      "service": "HTTP / HTTPS",
      "en": {
        "desc": "Web traffic (80 plaintext, 443 encrypted via TLS / HTTP/2 / HTTP/3 QUIC).",
        "sec": "Redirect 80 → 443, enforce HSTS, TLS 1.2/1.3, CSP, and secure cookie flags."
      },
      "pl": {
        "desc": "Ruch WWW (80 otwarty tekst, 443 szyfrowany przez TLS / HTTP/2 / HTTP/3 QUIC).",
        "sec": "Przekieruj 80 → 443, wymuszaj HSTS, TLS 1.2/1.3, CSP oraz bezpieczne flagi ciasteczek."
      }
    },
    {
      "port": "88",
      "proto": "TCP / UDP",
      "service": "Kerberos",
      "en": {
        "desc": "Ticket-based authentication protocol used in Active Directory domains (TGT / TGS).",
        "sec": "Use strong/gMSA service account passwords, keep clocks synchronized (NTP), and restrict delegation."
      },
      "pl": {
        "desc": "Protokół uwierzytelniania oparty na biletach (TGT / TGS) w domenach Active Directory.",
        "sec": "Stosuj silne hasła lub gMSA dla kont usługowych, pilnuj synchronizacji czasu NTP i ograniczaj delegacje."
      }
    },
    {
      "port": "135 / 139 / 445",
      "proto": "TCP",
      "service": "RPC / NetBIOS / SMB",
      "en": {
        "desc": "Windows file sharing, printer sharing, and remote procedure calls.",
        "sec": "Never expose SMB (445) to the internet; disable SMBv1, enforce SMB Signing, and audit share ACLs."
      },
      "pl": {
        "desc": "Udostępnianie plików, drukarek i wywołania RPC w środowiskach Windows/Samba.",
        "sec": "Nigdy nie wystawiaj SMB (445) do internetu; wyłącz SMBv1, wymuś SMB Signing i audytuj uprawnienia udziałów."
      }
    },
    {
      "port": "161 / 162",
      "proto": "UDP",
      "service": "SNMP (Simple Network Management Protocol)",
      "en": {
        "desc": "Monitors and manages routers, switches, and servers (161 polling, 162 traps).",
        "sec": "Avoid SNMPv1/v2c plaintext community strings ('public'/'private'); use SNMPv3 with authPriv."
      },
      "pl": {
        "desc": "Monitorowanie i zarządzanie urządzeniami sieciowymi (161 odpytywanie, 162 pułapki/trapy).",
        "sec": "Unikaj SNMPv1/v2c z domyślnymi nazwami ('public'/'private'); używaj SNMPv3 z szyfrowaniem (authPriv)."
      }
    },
    {
      "port": "389 / 636",
      "proto": "TCP",
      "service": "LDAP / LDAPS",
      "en": {
        "desc": "Directory service queries and authentication (389 plaintext/StartTLS, 636 encrypted over TLS).",
        "sec": "Enforce LDAPS (636) and LDAP Signing / Channel Binding; disable anonymous binds."
      },
      "pl": {
        "desc": "Zapytania i uwierzytelnianie w usługach katalogowych (389 otwarty tekst/StartTLS, 636 po TLS).",
        "sec": "Wymuszaj LDAPS (636) oraz podpisywanie LDAP; wyłącz anonimowe połączenia bind."
      }
    },
    {
      "port": "3389",
      "proto": "TCP / UDP",
      "service": "RDP (Remote Desktop Protocol)",
      "en": {
        "desc": "Graphical remote desktop access for Windows systems.",
        "sec": "Never expose 3389 directly to the internet; place behind VPN/RD Gateway with NLA and MFA."
      },
      "pl": {
        "desc": "Graficzny zdalny pulpit dla systemów Windows.",
        "sec": "Nigdy nie wystawiaj portu 3389 bezpośrednio na internet; schowaj go za VPN/bramą z NLA i MFA."
      }
    }
  ],
  "commands": [
    {
      "cmd": "ss -tulnp  (Linux)  |  netstat -ano  (Windows)",
      "cat": "Network & Sockets",
      "en": {
        "desc": "Lists all listening TCP/UDP ports, bound IP addresses, and owning process PIDs.",
        "sec": "Spot unexpected backdoor listeners or services accidentally bound to 0.0.0.0 instead of 127.0.0.1."
      },
      "pl": {
        "desc": "Wyświetla wszystkie nasłuchujące porty TCP/UDP, adresy IP oraz numery PID procesów.",
        "sec": "Pozwala wykryć nieoczekiwane usługi lub procesy nasłuchujące na 0.0.0.0 zamiast 127.0.0.1."
      }
    },
    {
      "cmd": "tcpdump -i eth0 -nn -s 0 -w trace.pcap",
      "cat": "Packet Capture",
      "en": {
        "desc": "Captures full packets without DNS resolution (-nn) to a PCAP file for Wireshark analysis.",
        "sec": "Essential for verifying cleartext protocols, DNS anomalies, and C2 network beacons."
      },
      "pl": {
        "desc": "Zapisuje pełne pakiety bez rozwiązywania nazw DNS (-nn) do pliku PCAP dla Wiresharka.",
        "sec": "Niezbędne do wykrywania nieszyfrowanych poświadczeń, anomalii DNS i podejrzanych połączeń."
      }
    },
    {
      "cmd": "dig +short example.com A && dig +short example.com TXT",
      "cat": "DNS Diagnostics",
      "en": {
        "desc": "Queries DNS records directly to inspect IP mappings, SPF, and DMARC policies.",
        "sec": "Verify domain email protection records and detect unexpected DNS changes."
      },
      "pl": {
        "desc": "Odpytuje rekordy DNS, pokazując mapowania IP oraz polityki SPF i DMARC.",
        "sec": "Pozwala szybko sprawdzić zabezpieczenia poczty domeny i wykryć nieautoryzowane zmiany DNS."
      }
    },
    {
      "cmd": "ps auxf  (Linux)  |  Get-Process / wmic process list",
      "cat": "Process Triage",
      "en": {
        "desc": "Displays running processes, owners, CPU/RAM usage, and parent-child tree hierarchy.",
        "sec": "Identify suspicious child processes spawned by Office apps, browsers, or web servers."
      },
      "pl": {
        "desc": "Pokazuje uruchomione procesy, właścicieli, zużycie zasobów oraz hierarchię rodzic–dziecko.",
        "sec": "Ułatwia wykrycie podejrzanych procesów uruchomionych przez przeglądarkę, pakiet biurowy lub serwer WWW."
      }
    },
    {
      "cmd": "id && sudo -l  (Linux)  |  whoami /priv  (Windows)",
      "cat": "Identity & Privileges",
      "en": {
        "desc": "Shows current user identity, group memberships, and allowed sudo rules or Windows token privileges.",
        "sec": "Audit least-privilege compliance and check for overly permissive sudo/token privileges."
      },
      "pl": {
        "desc": "Wyświetla bieżącą tożsamość, grupy oraz dozwolone reguły sudo lub przywileje tokenu Windows.",
        "sec": "Podstawa audytu zasady najmniejszych uprawnień i wykrywania zbyt szerokich praw."
      }
    },
    {
      "cmd": "sha256sum file.iso  (Linux)  |  Get-FileHash file.iso -Algorithm SHA256",
      "cat": "Integrity Verification",
      "en": {
        "desc": "Computes a cryptographic SHA-256 digest to verify file integrity.",
        "sec": "Confirm downloaded installers/ISOs were not tampered with and generate file IOCs."
      },
      "pl": {
        "desc": "Oblicza kryptograficzny skrót SHA-256 w celu weryfikacji integralności pliku.",
        "sec": "Potwierdza, że pobrany obraz ISO/instalator nie został podmieniony, oraz służy do tworzenia IOC."
      }
    },
    {
      "cmd": "openssl s_client -connect example.com:443 -servername example.com",
      "cat": "TLS & Certificates",
      "en": {
        "desc": "Inspects the live TLS handshake, certificate chain, cipher suite, and expiration dates.",
        "sec": "Verify TLS 1.2/1.3 enforcement and valid certificate chains without relying solely on browser UI."
      },
      "pl": {
        "desc": "Pokazuje na żywo negocjację TLS, łańcuch certyfikatów, szyfr i daty ważności.",
        "sec": "Pozwala zweryfikować wymuszenie TLS 1.2/1.3 oraz poprawność łańcucha certyfikatów."
      }
    },
    {
      "cmd": "journalctl -u ssh --since \"1 hour ago\"  |  grep \"Failed password\" /var/log/auth.log",
      "cat": "Log Analysis",
      "en": {
        "desc": "Filters authentication and service logs to investigate failed logins and brute-force attempts.",
        "sec": "Core Blue Team triage step for detecting credential stuffing or unauthorized access."
      },
      "pl": {
        "desc": "Filtruje logi uwierzytelniania i usług pod kątem nieudanych logowań i prób brute-force.",
        "sec": "Podstawowy krok analizy Blue Team przy wykrywaniu prób przejęcia kont."
      }
    }
  ],
  "questions": [
    {
      "id": 1,
      "moduleId": 1,
      "en": {
        "q": "Which process memory region stores function return addresses and local variables?",
        "opts": [
          "The Stack",
          "The .text code segment",
          "The Heap",
          "The Master File Table"
        ],
        "ans": 0,
        "exp": "The Stack stores LIFO stack frames containing local variables, saved pointers, and the return address."
      },
      "pl": {
        "q": "Który obszar pamięci procesu przechowuje adresy powrotu z funkcji oraz zmienne lokalne?",
        "opts": [
          "Stos (Stack)",
          "Sekcja kodu .text",
          "Sterta (Heap)",
          "Tablica MFT"
        ],
        "ans": 0,
        "exp": "Stos (Stack) przechowuje ramki wywołań funkcji, zmienne lokalne oraz adres powrotu (return address)."
      }
    },
    {
      "id": 2,
      "moduleId": 1,
      "en": {
        "q": "What security principle prevents a memory page from being simultaneously writable and executable?",
        "opts": [
          "W^X (Write XOR Execute / DEP)",
          "ARP Spoofing",
          "DHCP Snooping",
          "DNSSEC"
        ],
        "ans": 0,
        "exp": "W^X (implemented via DEP/NX) ensures memory pages are either writable (data) or executable (code), never both."
      },
      "pl": {
        "q": "Jaka zasada bezpieczeństwa zapobiega jednoczesnemu prawu zapisu i wykonywania kodu na tej samej stronie pamięci?",
        "opts": [
          "W^X (Write XOR Execute / DEP)",
          "ARP Spoofing",
          "DHCP Snooping",
          "DNSSEC"
        ],
        "ans": 0,
        "exp": "Zasada W^X (realizowana przez DEP/NX) sprawia, że strona pamięci jest albo zapisywalna, albo wykonywalna — nigdy naraz."
      }
    },
    {
      "id": 3,
      "moduleId": 1,
      "en": {
        "q": "What is the key architectural difference between a Virtual Machine and a Docker container?",
        "opts": [
          "A VM runs its own guest OS kernel, while containers share the host OS kernel",
          "Containers require hardware hypervisors while VMs do not",
          "VMs cannot use virtual networks",
          "Containers always provide stronger kernel isolation than VMs"
        ],
        "ans": 0,
        "exp": "VMs virtualize hardware and boot a full guest kernel; containers isolate user-space processes via namespaces/cgroups on the shared host kernel."
      },
      "pl": {
        "q": "Jaka jest główna różnica architektoniczna między maszyną wirtualną (VM) a kontenerem Docker?",
        "opts": [
          "VM uruchamia własne jądro systemu gościa, a kontenery współdzielą jądro hosta",
          "Kontenery wymagają hipernadzorcy sprzętowego, a VM nie",
          "VM nie obsługują sieci wirtualnych",
          "Kontenery zapewniają zawsze silniejszą izolację jądra niż VM"
        ],
        "ans": 0,
        "exp": "Maszyna wirtualna uruchamia własny system operacyjny i jądro, natomiast kontenery izolują procesy na wspólnym jądrze hosta (namespaces i cgroups)."
      }
    },
    {
      "id": 4,
      "moduleId": 1,
      "en": {
        "q": "What do the magic bytes `4D 5A` (`MZ`) at the beginning of a file indicate?",
        "opts": [
          "A Windows PE executable (.exe / .dll)",
          "A Linux ELF binary",
          "A gzip archive",
          "A PNG image"
        ],
        "ans": 0,
        "exp": "`MZ` (0x4D 0x5A) is the DOS/PE header signature for Windows executables and libraries."
      },
      "pl": {
        "q": "Na co wskazują bajty magiczne `4D 5A` (`MZ`) na początku pliku?",
        "opts": [
          "Plik wykonywalny Windows PE (.exe / .dll)",
          "Plik binarny Linux ELF",
          "Archiwum gzip",
          "Obraz PNG"
        ],
        "ans": 0,
        "exp": "`MZ` (0x4D 0x5A) to sygnatura nagłówka plików wykonywalnych i bibliotek Windows PE."
      }
    },
    {
      "id": 5,
      "moduleId": 1,
      "en": {
        "q": "What does the Sticky Bit on `/tmp` in Linux enforce?",
        "opts": [
          "Users can only delete or rename files they own inside that directory",
          "Every file runs as root",
          "Files cannot be read by anyone",
          "Files are automatically encrypted"
        ],
        "ans": 0,
        "exp": "The Sticky Bit prevents users from deleting other users' files in shared directories like `/tmp`."
      },
      "pl": {
        "q": "Co wymusza bit specjalny Sticky Bit na katalogu `/tmp` w Linuxie?",
        "opts": [
          "Użytkownik może usunąć lub zmienić nazwę tylko własnych plików w tym katalogu",
          "Każdy plik uruchamia się jako root",
          "Nikt nie może odczytać plików",
          "Pliki są automatycznie szyfrowane"
        ],
        "ans": 0,
        "exp": "Sticky Bit chroni pliki użytkowników we współdzielonych katalogach takich jak `/tmp` przed skasowaniem przez inne konta."
      }
    },
    {
      "id": 6,
      "moduleId": 2,
      "en": {
        "q": "Which protocol resolves an IPv4 address to a physical 48-bit MAC address on a local LAN?",
        "opts": [
          "ARP",
          "DNS",
          "BGP",
          "SNMP"
        ],
        "ans": 0,
        "exp": "ARP (Address Resolution Protocol) maps Layer 3 IPv4 addresses to Layer 2 MAC addresses within a local broadcast domain."
      },
      "pl": {
        "q": "Który protokół tłumaczy adres IPv4 na fizyczny 48-bitowy adres MAC w sieci lokalnej LAN?",
        "opts": [
          "ARP",
          "DNS",
          "BGP",
          "SNMP"
        ],
        "ans": 0,
        "exp": "ARP (Address Resolution Protocol) mapuje adresy IPv4 (warstwa 3) na adresy MAC (warstwa 2) w sieci lokalnej."
      }
    },
    {
      "id": 7,
      "moduleId": 2,
      "en": {
        "q": "How many usable host IPv4 addresses exist in a `/24` (`255.255.255.0`) subnet?",
        "opts": [
          "254",
          "256",
          "128",
          "512"
        ],
        "ans": 0,
        "exp": "2^8 = 256 total addresses, minus 1 network address and 1 broadcast address = 254 usable host addresses."
      },
      "pl": {
        "q": "Ile użytecznych adresów hostów IPv4 mieści się w podsieci `/24` (`255.255.255.0`)?",
        "opts": [
          "254",
          "256",
          "128",
          "512"
        ],
        "ans": 0,
        "exp": "2^8 = 256 adresów łącznie, minus 1 adres sieci i 1 adres rozgłoszeniowy = 254 użyteczne adresy hostów."
      }
    },
    {
      "id": 8,
      "moduleId": 2,
      "en": {
        "q": "What is the exact sequence of flags in a TCP 3-Way Handshake?",
        "opts": [
          "SYN → SYN-ACK → ACK",
          "SYN → ACK → FIN",
          "ACK → SYN → RST",
          "HELLO → ACK → DATA"
        ],
        "ans": 0,
        "exp": "TCP establishes a connection via SYN (client), SYN-ACK (server), and ACK (client)."
      },
      "pl": {
        "q": "Jaka jest dokładna kolejność flag podczas nawiązywania połączenia TCP (3-Way Handshake)?",
        "opts": [
          "SYN → SYN-ACK → ACK",
          "SYN → ACK → FIN",
          "ACK → SYN → RST",
          "HELLO → ACK → DATA"
        ],
        "ans": 0,
        "exp": "Połączenie TCP otwiera się sekwencją SYN (klient) → SYN-ACK (serwer) → ACK (klient)."
      }
    },
    {
      "id": 9,
      "moduleId": 2,
      "en": {
        "q": "Which port and protocol are used by SMB file sharing on modern Windows networks?",
        "opts": [
          "TCP 445",
          "UDP 53",
          "TCP 22",
          "UDP 161"
        ],
        "ans": 0,
        "exp": "Modern SMB (Server Message Block) operates directly over TCP port 445."
      },
      "pl": {
        "q": "Który port i protokół obsługuje nowoczesne udostępnianie plików SMB w sieciach Windows?",
        "opts": [
          "TCP 445",
          "UDP 53",
          "TCP 22",
          "UDP 161"
        ],
        "ans": 0,
        "exp": "Nowoczesny protokół SMB działa bezpośrednio na porcie TCP 445."
      }
    },
    {
      "id": 10,
      "moduleId": 2,
      "en": {
        "q": "Which DNS record type stores SPF, DKIM, and DMARC policies?",
        "opts": [
          "TXT",
          "MX",
          "PTR",
          "AAAA"
        ],
        "ans": 0,
        "exp": "TXT records hold arbitrary text strings used for domain verification and email security policies (SPF, DKIM, DMARC)."
      },
      "pl": {
        "q": "Który typ rekordu DNS przechowuje polityki SPF, DKIM oraz DMARC?",
        "opts": [
          "TXT",
          "MX",
          "PTR",
          "AAAA"
        ],
        "ans": 0,
        "exp": "Rekordy TXT przechowują dane tekstowe wykorzystywane m.in. do publikacji rekordów SPF, DKIM i DMARC."
      }
    },
    {
      "id": 11,
      "moduleId": 2,
      "en": {
        "q": "Which cookie attribute prevents client-side JavaScript from reading the cookie via `document.cookie`?",
        "opts": [
          "HttpOnly",
          "Secure",
          "Domain",
          "Max-Age"
        ],
        "ans": 0,
        "exp": "`HttpOnly` blocks JavaScript access to cookies, helping protect session identifiers from XSS theft."
      },
      "pl": {
        "q": "Który atrybut ciasteczka blokuje możliwość jego odczytu przez JavaScript (`document.cookie`)?",
        "opts": [
          "HttpOnly",
          "Secure",
          "Domain",
          "Max-Age"
        ],
        "ans": 0,
        "exp": "Flaga `HttpOnly` uniemożliwia odczyt ciasteczka z poziomu JavaScriptu, chroniąc sesję przed kradzieżą w razie XSS."
      }
    },
    {
      "id": 12,
      "moduleId": 2,
      "en": {
        "q": "What does it mean if a server service is bound to `0.0.0.0:3306`?",
        "opts": [
          "It listens on all available IPv4 network interfaces",
          "It is only reachable from localhost",
          "The port is closed by the kernel",
          "It uses IPv6 exclusively"
        ],
        "ans": 0,
        "exp": "`0.0.0.0` is the wildcard IPv4 address meaning the service accepts traffic arriving on every network interface."
      },
      "pl": {
        "q": "Co oznacza, że usługa na serwerze nasłuchuje na adresie `0.0.0.0:3306`?",
        "opts": [
          "Nasłuchuje na wszystkich dostępnych interfejsach sieciowych IPv4",
          "Jest dostępna wyłącznie lokalnie (localhost)",
          "Port jest zamknięty przez jądro",
          "Używa wyłącznie IPv6"
        ],
        "ans": 0,
        "exp": "`0.0.0.0` oznacza nasłuchiwanie na każdym interfejsie sieciowym IPv4 maszyny."
      }
    },
    {
      "id": 13,
      "moduleId": 2,
      "en": {
        "q": "Which port is used by LDAPS (LDAP over TLS)?",
        "opts": [
          "TCP 636",
          "TCP 389",
          "TCP 88",
          "UDP 67"
        ],
        "ans": 0,
        "exp": "TCP 636 is standard LDAPS (encrypted), whereas TCP 389 is unencrypted LDAP (unless upgraded via StartTLS)."
      },
      "pl": {
        "q": "Który port obsługuje szyfrowany protokół LDAPS (LDAP po TLS)?",
        "opts": [
          "TCP 636",
          "TCP 389",
          "TCP 88",
          "UDP 67"
        ],
        "ans": 0,
        "exp": "Port TCP 636 to szyfrowany LDAPS, natomiast TCP 389 to klasyczny LDAP bez szyfrowania."
      }
    },
    {
      "id": 14,
      "moduleId": 2,
      "en": {
        "q": "Which switch feature defends against rogue DHCP servers on a local network?",
        "opts": [
          "DHCP Snooping",
          "Port Mirroring (SPAN)",
          "Split Tunneling",
          "NAT Overload"
        ],
        "ans": 0,
        "exp": "DHCP Snooping designates trusted uplink ports and blocks DHCP Offer/ACK messages coming from untrusted client ports."
      },
      "pl": {
        "q": "Jaka funkcja przełącznika sieciowego chroni przed fałszywymi serwerami DHCP w sieci lokalnej?",
        "opts": [
          "DHCP Snooping",
          "Port Mirroring (SPAN)",
          "Split Tunneling",
          "NAT Overload"
        ],
        "ans": 0,
        "exp": "DHCP Snooping rozróżnia porty zaufane i niezaufane, blokując odpowiedzi serwerów DHCP z portów klienckich."
      }
    },
    {
      "id": 15,
      "moduleId": 2,
      "en": {
        "q": "Which command on Linux shows listening sockets along with the process name and PID?",
        "opts": [
          "ss -tulnp",
          "df -h",
          "chmod +x",
          "dig +trace"
        ],
        "ans": 0,
        "exp": "`ss -tulnp` lists TCP (`-t`), UDP (`-u`), listening (`-l`), numeric (`-n`), and process info (`-p`)."
      },
      "pl": {
        "q": "Które polecenie w Linuxie pokazuje nasłuchujące gniazda sieciowe wraz z nazwą procesu i PID?",
        "opts": [
          "ss -tulnp",
          "df -h",
          "chmod +x",
          "dig +trace"
        ],
        "ans": 0,
        "exp": "`ss -tulnp` wyświetla gniazda TCP (`-t`), UDP (`-u`), nasłuchujące (`-l`), numerycznie (`-n`) i z procesem (`-p`)."
      }
    },
    {
      "id": 16,
      "moduleId": 2,
      "en": {
        "q": "Why should RDP (TCP 3389) never be exposed directly to the public internet?",
        "opts": [
          "It exposes remote login directly to brute-force attacks and pre-auth vulnerabilities",
          "RDP does not support encryption",
          "RDP only works on port 80",
          "RDP disables Windows Firewall"
        ],
        "ans": 0,
        "exp": "Direct internet-facing RDP is a top initial access vector for ransomware via credential brute-forcing or protocol flaws; always place it behind VPN/Gateway + MFA."
      },
      "pl": {
        "q": "Dlaczego portu RDP (TCP 3389) nie należy wystawiać bezpośrednio do publicznego internetu?",
        "opts": [
          "Wystawia ekran logowania bezpośrednio na ataki siłowe i podatności",
          "RDP w ogóle nie obsługuje szyfrowania",
          "RDP działa tylko na porcie 80",
          "RDP wyłącza zaporę Windows"
        ],
        "ans": 0,
        "exp": "Bezpośredni RDP w internecie to jeden z głównych wektorów wejścia grup ransomware; zawsze należy go chronić przez VPN/bramę oraz MFA."
      }
    },
    {
      "id": 17,
      "moduleId": 1,
      "en": {
        "q": "Which IPv4 address block belongs to the RFC 1918 private address space?",
        "opts": [
          "172.16.0.0/12",
          "8.8.8.0/24",
          "1.1.1.0/24",
          "172.32.0.0/16"
        ],
        "ans": 0,
        "exp": "`172.16.0.0/12` covers `172.16.0.0` through `172.31.255.255`. Note that `172.32.0.0` is public!"
      },
      "pl": {
        "q": "Która pula adresów IPv4 należy do prywatnej przestrzeni adresowej RFC 1918?",
        "opts": [
          "172.16.0.0/12",
          "8.8.8.0/24",
          "1.1.1.0/24",
          "172.32.0.0/16"
        ],
        "ans": 0,
        "exp": "`172.16.0.0/12` obejmuje zakres od `172.16.0.0` do `172.31.255.255`. Uwaga: `172.32.0.0` to już adres publiczny!"
      }
    },
    {
      "id": 18,
      "moduleId": 2,
      "en": {
        "q": "Which SNMP version provides both message authentication and payload encryption?",
        "opts": [
          "SNMPv3 (authPriv)",
          "SNMPv1",
          "SNMPv2c",
          "SNMP-Broadcast"
        ],
        "ans": 0,
        "exp": "SNMPv1 and SNMPv2c send community strings in cleartext; SNMPv3 (`authPriv`) adds user authentication and encryption."
      },
      "pl": {
        "q": "Która wersja protokołu SNMP zapewnia jednocześnie uwierzytelnianie oraz szyfrowanie przesyłanych danych?",
        "opts": [
          "SNMPv3 (authPriv)",
          "SNMPv1",
          "SNMPv2c",
          "SNMP-Broadcast"
        ],
        "ans": 0,
        "exp": "SNMPv1 i SNMPv2c przesyłają hasła (community strings) otwartym tekstem; dopiero SNMPv3 (`authPriv`) szyfruje ruch."
      }
    },
    {
      "id": 19,
      "moduleId": 1,
      "en": {
        "q": "What is a TOCTOU (Time-of-Check to Time-of-Use) vulnerability?",
        "opts": [
          "A race condition where a resource changes between security validation and actual use",
          "A certificate expiration error",
          "A DNS cache timeout",
          "A weak Wi-Fi password"
        ],
        "ans": 0,
        "exp": "TOCTOU occurs when an attacker alters a file, symlink, or state after the program checks permissions but before it acts on the resource."
      },
      "pl": {
        "q": "Czym jest podatność typu TOCTOU (Time-of-Check to Time-of-Use)?",
        "opts": [
          "Wyścigiem (race condition), w którym zasób zmienia się między sprawdzeniem a użyciem",
          "Błędem wygasłego certyfikatu",
          "Wygaśnięciem pamięci podręcznej DNS",
          "Słabym hasłem Wi-Fi"
        ],
        "ans": 0,
        "exp": "TOCTOU zachodzi, gdy stan zasobu (np. pliku lub dowiązania) zostanie zmieniony już po weryfikacji uprawnień, ale tuż przed wykonaniem operacji."
      }
    },
    {
      "id": 20,
      "moduleId": 2,
      "en": {
        "q": "Which HTTP status code indicates that the user is authenticated, but lacks permission to access the resource?",
        "opts": [
          "403 Forbidden",
          "401 Unauthorized",
          "404 Not Found",
          "302 Found"
        ],
        "ans": 0,
        "exp": "`401` means unauthenticated (identity unknown/invalid), whereas `403 Forbidden` means the server knows who you are, but authorization failed."
      },
      "pl": {
        "q": "Który kod odpowiedzi HTTP oznacza, że użytkownik jest uwierzytelniony, ale nie ma uprawnień do danego zasobu?",
        "opts": [
          "403 Forbidden",
          "401 Unauthorized",
          "404 Not Found",
          "302 Found"
        ],
        "ans": 0,
        "exp": "`401` oznacza brak poprawnego uwierzytelnienia, natomiast `403 Forbidden` oznacza odmowę autoryzacji mimo rozpoznanej tożsamości."
      }
    }
  ]
};
