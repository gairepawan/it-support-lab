# IT Support Lab — Interactive Help Desk Simulation Platform

**Live App (GitHub Pages):** https://gairepawan.github.io/it-support-lab/

An interactive enterprise IT Help Desk & Desktop Support simulation platform set inside **Meridian Corp** (`meridiancorp.local`), where learners troubleshoot real-world incidents as an L1/L2 IT Support Technician.

> **Safety Notice:** All Windows Command Prompt, Active Directory, Microsoft 365, Network, and Remote Desktop environments are **100% simulated in-browser state machines**. No commands are ever executed on your host computer.

## Highlights

- **13 Enterprise Navigation Sections:** Dashboard, My Tickets, Ticket Queue, Virtual IT Lab, Active Directory, Windows Simulator, Network Lab, Microsoft 365 Lab, Remote Support, Training Scenarios, Knowledge Base, Performance & Badges, and Settings.
- **Unified State-Driven Simulation Engine (`engine/core.js`):** Changes made in any simulator immediately reflect everywhere else (for example, fixing DNS in Network Lab or Windows Settings makes `ping google.com` and `nslookup` succeed in Command Prompt; unlocking an account in Active Directory clears `LOCKED OUT` in `net user`).
- **25 Realistic Scenarios (`engine/data.js`):**
  - 10 Beginner (password reset, AD lockout, Wi-Fi adapter, printer spooler, Outlook profile, slow PC, mapped drive, monitor input, Teams mic, proxy setting)
  - 10 Intermediate (DNS failure, DHCP APIPA, mailbox quota, missing M365 license, Windows Update `0x80070005`, GPO drive disconnect, VPN group missing, MSI Error 1618, printer port mismatch, flapping Ethernet cable)
  - 5 Advanced (routing/gateway outage, compromised executive account + SecOps escalation, hosts tampering + GPO, runaway process + NTFS errors, multi-user Floor 4 network outage)
- **4 Training Modes:** Guided, Practice (on-demand hints), Challenge (no hints, 1.3× XP), and Exam (3-ticket assessment, 1.5× XP).
- **Scoring & Progression:** Tracks troubleshooting steps, root cause accuracy, ticket documentation quality, employee communication score, escalation appropriateness, XP leveling, and 8 achievement badges.
- **Dark & Light Themes:** Enterprise slate palette inspired by ServiceNow, Jira Service Management, Microsoft Intune, and Windows 11.

## Architecture

```text
it-support-lab/
├── index.html                               # Runnable entry page (zero build required)
├── engine/
│   ├── data.js                              # 14 employees, 25 scenarios, 8 badges, 9 KB articles
│   └── core.js                              # State-driven simulation, CMD, chat & scoring engine
├── app/
│   └── ui.js                                # Enterprise shell & all 13 interactive views
├── tests/
│   └── engine.test.mjs                      # Automated Node.js unit test suite
├── supabase/
│   └── migrations/001_initial_schema.sql    # PostgreSQL schema + RLS policies for Supabase
├── src/
│   ├── lib/supabase.ts                      # Optional Supabase client with localStorage fallback
│   └── types/index.ts                       # Full TypeScript interfaces
├── package.json                             # React + TypeScript + Tailwind + Supabase scripts
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## Quick Start

### 1. Run Immediately (Zero Build)
Serve the repo folder with any static server and open `index.html`:

```bash
python3 -m http.server 8000
# Open http://localhost:8000
```

### 2. Run Engine Unit Tests
```bash
node tests/engine.test.mjs
```

### 3. Connect Supabase / PostgreSQL (Optional)
1. Create a Supabase project and execute `supabase/migrations/001_initial_schema.sql` in the SQL Editor.
2. Copy `.env.example` to `.env` and populate `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
3. Install packages with `npm install` when porting/extending the React + TypeScript frontend in `src/`.

## Supported Simulated Windows Commands

`ipconfig`, `ipconfig /all`, `ipconfig /release`, `ipconfig /renew`, `ipconfig /flushdns`, `ping`, `tracert`, `nslookup`, `hostname`, `whoami`, `systeminfo`, `net user`, `net use`, `net start spooler`, `net stop spooler`, `tasklist`, `taskkill`, `sfc /scannow`, `chkdsk`, `gpupdate /force`, `dir`, `cls`, `help`
