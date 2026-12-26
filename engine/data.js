/* IT Support Lab — Meridian Corp Data Catalog (Employees, 25 Scenarios, KB, Badges) */
(function (root) {
  const EMPLOYEES = [
    { id: 'emp-01', username: 'erostova', fullName: 'Elena Rostova', email: 'erostova@meridiancorp.com', department: 'Finance', title: 'Senior Financial Analyst', ou: 'OU=Finance,OU=Users,DC=meridiancorp,DC=local', deviceName: 'WKS-FIN-042', location: 'HQ - Floor 4, Desk 412', groups: ['Domain Users', 'Finance-ReadWrite', 'SAP-Users', 'VPN-Users'] },
    { id: 'emp-02', username: 'mchen', fullName: 'Marcus Chen', email: 'mchen@meridiancorp.com', department: 'Engineering', title: 'Software Engineer', ou: 'OU=Engineering,OU=Users,DC=meridiancorp,DC=local', deviceName: 'LAP-ENG-118', location: 'HQ - Floor 3, Desk 308', groups: ['Domain Users', 'Engineering-Dev', 'GitHub-Enterprise', 'VPN-Users'] },
    { id: 'emp-03', username: 'pnair', fullName: 'Priya Nair', email: 'pnair@meridiancorp.com', department: 'Marketing', title: 'Content Strategist', ou: 'OU=Marketing,OU=Users,DC=meridiancorp,DC=local', deviceName: 'LAP-MKT-029', location: 'HQ - Floor 2, Desk 214', groups: ['Domain Users', 'Marketing-Shared', 'Adobe-CC-Users'] },
    { id: 'emp-04', username: 'dokafor', fullName: 'David Okafor', email: 'dokafor@meridiancorp.com', department: 'Sales', title: 'Account Executive', ou: 'OU=Sales,OU=Users,DC=meridiancorp,DC=local', deviceName: 'LAP-SLS-087', location: 'Remote - Chicago, IL', groups: ['Domain Users', 'Sales-CRM', 'VPN-Users', 'M365-E3'] },
    { id: 'emp-05', username: 'hkim', fullName: 'Hannah Kim', email: 'hkim@meridiancorp.com', department: 'Human Resources', title: 'HR Business Partner', ou: 'OU=HR,OU=Users,DC=meridiancorp,DC=local', deviceName: 'WKS-HR-015', location: 'HQ - Floor 5, Desk 502', groups: ['Domain Users', 'HR-Confidential', 'Workday-Users'] },
    { id: 'emp-06', username: 'jmorales', fullName: 'Javier Morales', email: 'jmorales@meridiancorp.com', department: 'Operations', title: 'Logistics Coordinator', ou: 'OU=Operations,OU=Users,DC=meridiancorp,DC=local', deviceName: 'WKS-OPS-061', location: 'West Warehouse - Office B', groups: ['Domain Users', 'Warehouse-Ops', 'Print-Ops-East'] },
    { id: 'emp-07', username: 'sabbott', fullName: 'Sarah Abbott', email: 'sabbott@meridiancorp.com', department: 'Legal', title: 'Corporate Counsel', ou: 'OU=Legal,OU=Users,DC=meridiancorp,DC=local', deviceName: 'LAP-LGL-009', location: 'HQ - Floor 6, Suite 601', groups: ['Domain Users', 'Legal-Archive', 'VPN-Users'] },
    { id: 'emp-08', username: 'tnguyen', fullName: 'Tyler Nguyen', email: 'tnguyen@meridiancorp.com', department: 'Customer Success', title: 'Onboarding Specialist', ou: 'OU=CS,OU=Users,DC=meridiancorp,DC=local', deviceName: 'LAP-CS-054', location: 'Remote - Austin, TX', groups: ['Domain Users', 'CS-Support', 'VPN-Users'] },
    { id: 'emp-09', username: 'alindqvist', fullName: 'Astrid Lindqvist', email: 'alindqvist@meridiancorp.com', department: 'Design', title: 'Product Designer', ou: 'OU=Design,OU=Users,DC=meridiancorp,DC=local', deviceName: 'WKS-DES-023', location: 'HQ - Floor 3, Studio A', groups: ['Domain Users', 'Design-Assets', 'Figma-Editors'] },
    { id: 'emp-10', username: 'rpatel', fullName: 'Rohan Patel', email: 'rpatel@meridiancorp.com', department: 'Finance', title: 'AP Specialist', ou: 'OU=Finance,OU=Users,DC=meridiancorp,DC=local', deviceName: 'WKS-FIN-047', location: 'HQ - Floor 4, Desk 421', groups: ['Domain Users', 'Finance-ReadWrite', 'Print-Fin-4F'] },
    { id: 'emp-11', username: 'cmiller', fullName: 'Claire Miller', email: 'cmiller@meridiancorp.com', department: 'Executive', title: 'VP of Operations', ou: 'OU=Executive,OU=Users,DC=meridiancorp,DC=local', deviceName: 'LAP-EXC-003', location: 'HQ - Floor 7, Office 702', groups: ['Domain Users', 'Exec-Leadership', 'VPN-Users', 'M365-E5'] },
    { id: 'emp-12', username: 'bwilliams', fullName: 'Brandon Williams', email: 'bwilliams@meridiancorp.com', department: 'Engineering', title: 'QA Automation Lead', ou: 'OU=Engineering,OU=Users,DC=meridiancorp,DC=local', deviceName: 'WKS-ENG-134', location: 'HQ - Floor 3, Lab 2', groups: ['Domain Users', 'Engineering-QA', 'Lab-Servers'] },
    { id: 'emp-13', username: 'kbrooks', fullName: 'Kendra Brooks', email: 'kbrooks@meridiancorp.com', department: 'Procurement', title: 'Vendor Manager', ou: 'OU=Operations,OU=Users,DC=meridiancorp,DC=local', deviceName: 'WKS-PRC-011', location: 'HQ - Floor 4, Desk 405', groups: ['Domain Users', 'Procurement-Docs', 'M365-E3'] },
    { id: 'emp-14', username: 'lrossi', fullName: 'Luca Rossi', email: 'lrossi@meridiancorp.com', department: 'Sales', title: 'Solutions Consultant', ou: 'OU=Sales,OU=Users,DC=meridiancorp,DC=local', deviceName: 'LAP-SLS-092', location: 'Remote - Boston, MA', groups: ['Domain Users', 'Sales-CRM', 'VPN-Users'] },
  ];

  const ALL_AD_GROUPS = [
    'Domain Users', 'Finance-ReadWrite', 'Engineering-Dev', 'Engineering-QA',
    'Marketing-Shared', 'Sales-CRM', 'HR-Confidential', 'Legal-Archive',
    'Warehouse-Ops', 'Design-Assets', 'Procurement-Docs', 'VPN-Users',
    'Print-Fin-4F', 'Print-Ops-East', 'M365-E3', 'M365-E5', 'IT-Helpdesk-L1', 'Security-Watchlist'
  ];

  const SCENARIOS = [
    // --- BEGINNER (1–10) ---
    {
      id: 'scn-01', number: 1, title: 'Employee Forgot Windows Password', difficulty: 'Beginner',
      category: 'Account & Access', priority: 'Medium', slaMinutes: 60, xpReward: 120, employeeId: 'emp-03',
      complaint: 'Hi IT, I just returned from vacation and completely forgot my Windows password. I cannot sign in to my laptop.',
      background: 'Priya Nair returned from a 2-week PTO. Active Directory shows her account is active and not locked, but her password expired while she was away.',
      symptoms: ['Unable to log in to LAP-MKT-029', 'Credentials rejected at Windows logon screen', 'Employee is certain about username pnair'],
      availableTools: ['Active Directory', 'Employee Chat', 'Command Prompt'],
      rootCauseOptions: ['Account disabled by HR', 'Forgotten/expired Windows domain password', 'Corrupted local user profile', 'DNS server unreachable'],
      correctRootCause: 'Forgotten/expired Windows domain password',
      explanation: 'After verifying the user’s identity, resetting the domain password in Active Directory (with "User must change password at next logon" enabled) restores access securely.',
      proTip: 'Always verify identity via a secondary channel (manager, HR ticket, or callback to registered phone) before resetting a corporate password.',
      timeLimitSeconds: 600,
      steps: [
        { id: 's1', label: 'Look up pnair in Active Directory', hint: 'Open Active Directory and search for Priya Nair (pnair).', tool: 'Active Directory', completedBy: ['ad:inspect:pnair', 'cmd:net user'] },
        { id: 's2', label: 'Reset the domain password', hint: 'Click "Reset Password" on Priya Nair’s AD account card.', tool: 'Active Directory', completedBy: ['ad:resetPassword:pnair'] },
        { id: 's3', label: 'Confirm access with the employee', hint: 'Send a message in Employee Chat letting Priya know her temporary password is set.', tool: 'Employee Chat', completedBy: ['chat:sent'] }
      ]
    },
    {
      id: 'scn-02', number: 2, title: 'Active Directory Account Lockout', difficulty: 'Beginner',
      category: 'Account & Access', priority: 'High', slaMinutes: 30, xpReward: 130, employeeId: 'emp-01',
      complaint: 'Hi IT, I cannot log into my computer this morning. It says "The referenced account is currently locked out and may not be logged on to."',
      background: 'Elena recently changed her phone password and an old cached Exchange credential triggered 5 consecutive failed sign-in attempts.',
      symptoms: ['Windows logon shows account lockout error', 'Outlook on phone stopped syncing overnight', 'Bad password count is 5 in AD'],
      availableTools: ['Active Directory', 'Command Prompt', 'Employee Chat'],
      rootCauseOptions: ['Account locked due to excessive failed logins (stale mobile credential)', 'Account disabled for offboarding', 'Network cable unplugged', 'Missing M365 license'],
      correctRootCause: 'Account locked due to excessive failed logins (stale mobile credential)',
      explanation: 'Unlocking the AD account restores immediate access, while advising Elena to update her saved password on her phone prevents repeat lockouts.',
      proTip: 'Check "badPwdCount" via `net user erostova /domain` or AD properties and ask about phones/tablets with stale cached passwords so the lockout does not recur in 10 minutes.',
      timeLimitSeconds: 600,
      steps: [
        { id: 's1', label: 'Verify lockout status in AD or CMD', hint: 'Run `net user erostova /domain` or check Elena Rostova in Active Directory.', tool: 'Active Directory', completedBy: ['ad:inspect:erostova', 'cmd:net user'] },
        { id: 's2', label: 'Unlock Elena’s AD account', hint: 'Click "Unlock Account" on Elena Rostova’s account in Active Directory.', tool: 'Active Directory', completedBy: ['ad:unlock:erostova'] },
        { id: 's3', label: 'Ask about devices causing repeat lockouts', hint: 'Message Elena to confirm she updates her password on her phone/tablet.', tool: 'Employee Chat', completedBy: ['chat:sent'] }
      ]
    },
    {
      id: 'scn-03', number: 3, title: 'Laptop Cannot Connect to Wi-Fi', difficulty: 'Beginner',
      category: 'Network', priority: 'Medium', slaMinutes: 60, xpReward: 130, employeeId: 'emp-02',
      complaint: 'My laptop shows no Wi-Fi networks at all after I moved to a conference room. The globe icon has a red X.',
      background: 'Marcus accidentally toggled his wireless network adapter off / Airplane mode style during his meeting.',
      symptoms: ['No internet access on LAP-ENG-118', 'Wi-Fi adapter is Disabled', 'ping 8.8.8.8 fails immediately'],
      availableTools: ['Windows Simulator', 'Command Prompt', 'Network Lab', 'Remote Support'],
      rootCauseOptions: ['Wi-Fi network adapter disabled', 'DHCP scope exhausted', 'Corrupted hosts file', 'Expired M365 license'],
      correctRootCause: 'Wi-Fi network adapter disabled',
      explanation: 'Enabling the wireless adapter and connecting to Meridian-Corp Wi-Fi immediately restores IP connectivity and network access.',
      proTip: 'Always verify Layer 1/2 (physical cable, Wi-Fi switch, adapter enabled) before digging into DNS or routing tables.',
      timeLimitSeconds: 600,
      steps: [
        { id: 's1', label: 'Check network state via CMD or Settings', hint: 'Run `ipconfig` in Command Prompt or open Windows Simulator → Network.', tool: 'Command Prompt', completedBy: ['cmd:ipconfig', 'win:network'] },
        { id: 's2', label: 'Enable the network adapter', hint: 'In Windows Simulator → Network or Network Lab, enable the Wi-Fi adapter.', tool: 'Windows Simulator', completedBy: ['win:enableAdapter', 'net:enableAdapter'] },
        { id: 's3', label: 'Connect to corporate Wi-Fi', hint: 'Toggle Wi-Fi Connected ON in Windows Simulator → Network.', tool: 'Windows Simulator', completedBy: ['win:connectWifi'] }
      ]
    },
    {
      id: 'scn-04', number: 4, title: 'Office Printer Is Not Printing', difficulty: 'Beginner',
      category: 'Printers', priority: 'Medium', slaMinutes: 90, xpReward: 140, employeeId: 'emp-10',
      complaint: 'I sent 4 invoices to the 4th-floor printer and nothing is coming out. Other people say they printed earlier this morning.',
      background: 'The Windows Print Spooler service on WKS-FIN-047 crashed after a large PDF render job.',
      symptoms: ['4 documents stuck in queue', 'Print Spooler service is Stopped', 'Printer shows unavailable locally'],
      availableTools: ['Windows Simulator', 'Command Prompt', 'Remote Support'],
      rootCauseOptions: ['Print Spooler service stopped with stuck jobs', 'Toner cartridge empty', 'Active Directory account locked', 'VPN disconnected'],
      correctRootCause: 'Print Spooler service stopped with stuck jobs',
      explanation: 'Clearing the corrupted print queue and restarting the Print Spooler service (`net start spooler`) releases the spooler subsystem and lets documents print again.',
      proTip: 'When a spooler stops unexpectedly, always clear stuck `.SPL/.SHD` jobs before restarting so the bad job does not crash the spooler again.',
      timeLimitSeconds: 600,
      steps: [
        { id: 's1', label: 'Inspect Printers & Scanners', hint: 'Open Windows Simulator → Printers & Scanners to view queue status.', tool: 'Windows Simulator', completedBy: ['win:printers'] },
        { id: 's2', label: 'Clear stuck print jobs', hint: 'Click "Clear Print Queue" in Printers & Scanners.', tool: 'Windows Simulator', completedBy: ['win:clearQueue'] },
        { id: 's3', label: 'Restart Print Spooler service', hint: 'Click "Restart Spooler" or run `net start spooler` in Command Prompt.', tool: 'Command Prompt', completedBy: ['win:restartSpooler', 'cmd:net start spooler'] }
      ]
    },
    {
      id: 'scn-05', number: 5, title: 'Outlook Will Not Open', difficulty: 'Beginner',
      category: 'Microsoft 365', priority: 'High', slaMinutes: 45, xpReward: 140, employeeId: 'emp-05',
      complaint: 'Outlook hangs on "Loading Profile" and refuses to connect to my mailbox this morning. Webmail works on my phone.',
      background: 'Hannah’s desktop Outlook client lost its Exchange profile sync after a sudden system restart.',
      symptoms: ['Outlook fails to connect/open on WKS-HR-015', 'Outlook on the web (OWA) is accessible', 'Exchange profile reports Sync Error'],
      availableTools: ['Microsoft 365 Lab', 'Remote Support', 'Windows Simulator'],
      rootCauseOptions: ['Corrupted/disconnected local Outlook profile sync', 'M365 license expired', 'DNS server offline', 'Monitor input wrong'],
      correctRootCause: 'Corrupted/disconnected local Outlook profile sync',
      explanation: 'Rebuilding/reconnecting the Outlook profile in M365 Admin / Remote Support clears the hung OST sync lock and restores desktop mail.',
      proTip: 'Checking whether Outlook on the web (OWA) works immediately tells you if the issue is server/account-side or local to the desktop client.',
      timeLimitSeconds: 600,
      steps: [
        { id: 's1', label: 'Inspect mailbox status in M365 Lab', hint: 'Open Microsoft 365 Lab and select Hannah Kim.', tool: 'Microsoft 365 Lab', completedBy: ['m365:inspect'] },
        { id: 's2', label: 'Reconnect Outlook & repair mailbox sync', hint: 'Run "Reconnect Outlook" or "Repair Mailbox Sync" in M365 Lab.', tool: 'Microsoft 365 Lab', completedBy: ['m365:reconnectOutlook', 'm365:repairMailbox'] }
      ]
    },
    {
      id: 'scn-06', number: 6, title: 'Workstation Running Very Slowly', difficulty: 'Beginner',
      category: 'Windows OS', priority: 'Low', slaMinutes: 180, xpReward: 130, employeeId: 'emp-09',
      complaint: 'My computer takes 10 minutes to boot and freezes whenever I open Figma or Chrome. CPU is pinned near 95%!',
      background: 'Over a dozen heavy startup applications accumulated on WKS-DES-023 and a background updater is consuming excessive CPU.',
      symptoms: ['CPU at 96%, RAM at 91%', '14 enabled startup apps', 'Slow window switching'],
      availableTools: ['Windows Simulator', 'Command Prompt', 'Remote Support'],
      rootCauseOptions: ['Excessive startup programs and runaway CPU process', 'Hard drive completely missing', 'Account locked in AD', 'DHCP disabled'],
      correctRootCause: 'Excessive startup programs and runaway CPU process',
      explanation: 'Inspecting running tasks (`tasklist`), terminating the runaway process, and disabling unnecessary startup applications drops CPU/RAM back to normal.',
      proTip: 'Always check Task Manager / `tasklist` and Startup Apps before recommending a hardware upgrade or OS reimage.',
      timeLimitSeconds: 600,
      steps: [
        { id: 's1', label: 'Check CPU/processes via tasklist or System Info', hint: 'Run `tasklist` in Command Prompt or check Windows Simulator → System.', tool: 'Command Prompt', completedBy: ['cmd:tasklist', 'win:system', 'win:apps'] },
        { id: 's2', label: 'Disable heavy startup apps', hint: 'In Windows Simulator → Installed Apps, click "Disable Unnecessary Startup Apps".', tool: 'Windows Simulator', completedBy: ['win:disableStartup'] }
      ]
    },
    {
      id: 'scn-07', number: 7, title: 'Cannot Access Shared Network Folder', difficulty: 'Beginner',
      category: 'Account & Access', priority: 'Medium', slaMinutes: 90, xpReward: 140, employeeId: 'emp-06',
      complaint: 'I need the Q4 shipping spreadsheet on \\\\fileserver01\\Warehouse, but my S: drive disappeared and says "Access Denied" when I browse to it.',
      background: 'Javier’s shared drive mapping dropped AND his security group assignment needs verification in AD.',
      symptoms: ['S: drive not mapped in File Explorer', '`net use` shows disconnected share', 'Cannot open \\\\fileserver01\\Warehouse'],
      availableTools: ['Command Prompt', 'Active Directory', 'Remote Support'],
      rootCauseOptions: ['Disconnected mapped network drive (\\\\fileserver01\\Warehouse)', 'Corrupted BIOS', 'Blocked microphone permission', 'Printer spooler crashed'],
      correctRootCause: 'Disconnected mapped network drive (\\\\fileserver01\\Warehouse)',
      explanation: 'Verifying group membership and re-mapping the share with `net use S: \\\\fileserver01\\Warehouse /persistent:yes` restores persistent access.',
      proTip: 'Use the `/persistent:yes` switch when remapping drives via `net use` so the drive reconnects after the next reboot.',
      timeLimitSeconds: 600,
      steps: [
        { id: 's1', label: 'Inspect current mappings with `net use`', hint: 'Run `net use` in Command Prompt.', tool: 'Command Prompt', completedBy: ['cmd:net use'] },
        { id: 's2', label: 'Remap the shared drive', hint: 'Run `net use S: \\\\fileserver01\\Warehouse /persistent:yes` in Command Prompt.', tool: 'Command Prompt', completedBy: ['cmd:net use map'] }
      ]
    },
    {
      id: 'scn-08', number: 8, title: 'External Monitor Displays No Signal', difficulty: 'Beginner',
      category: 'Hardware', priority: 'Medium', slaMinutes: 90, xpReward: 120, employeeId: 'emp-13',
      complaint: 'I pressed a button on the side of my monitor by accident and now the screen is black showing "No Signal — HDMI-2". My PC power light is solid white.',
      background: 'Kendra’s PC is connected to DisplayPort, but the monitor input was accidentally switched to HDMI-2.',
      symptoms: ['PC is powered on and reachable remotely', 'Monitor displays "No Signal"', 'Active input source is HDMI-2 while cable is on DisplayPort'],
      availableTools: ['Windows Simulator', 'Remote Support', 'Employee Chat'],
      rootCauseOptions: ['Monitor input source set to wrong port (HDMI-2 instead of DisplayPort)', 'Failed motherboard', 'Account locked', 'Corrupted Group Policy'],
      correctRootCause: 'Monitor input source set to wrong port (HDMI-2 instead of DisplayPort)',
      explanation: 'Switching the monitor input source back to DisplayPort restores video output without needing a hardware replacement.',
      proTip: 'Always verify monitor power, cable seating, and input source before ordering a replacement monitor or docking station.',
      timeLimitSeconds: 600,
      steps: [
        { id: 's1', label: 'Open Display Settings', hint: 'Open Windows Simulator → Display to check connection and input source.', tool: 'Windows Simulator', completedBy: ['win:display'] },
        { id: 's2', label: 'Switch input to DisplayPort and detect display', hint: 'Select DisplayPort as the active input in Display Settings.', tool: 'Windows Simulator', completedBy: ['win:fixDisplay'] }
      ]
    },
    {
      id: 'scn-09', number: 9, title: 'Microsoft Teams Microphone Not Working', difficulty: 'Beginner',
      category: 'Microsoft 365', priority: 'Medium', slaMinutes: 60, xpReward: 130, employeeId: 'emp-08',
      complaint: 'I have a client kickoff call in 15 minutes and nobody can hear me in Teams! I can hear them fine.',
      background: 'A recent Windows privacy update toggled off desktop app microphone access on Tyler’s laptop.',
      symptoms: ['Audio output works normally', 'Teams shows "Your mic isn’t working"', 'Windows microphone privacy permission is Disabled'],
      availableTools: ['Windows Simulator', 'Microsoft 365 Lab', 'Remote Support'],
      rootCauseOptions: ['Windows microphone privacy permission disabled / Teams audio blocked', 'Expired Windows password', 'Network cable unplugged', 'DHCP lease expired'],
      correctRootCause: 'Windows microphone privacy permission disabled / Teams audio blocked',
      explanation: 'Re-enabling Windows Microphone permission for desktop apps and running Teams audio reset restores voice input immediately.',
      proTip: 'Check OS-level Privacy → Microphone permissions first before uninstalling Teams or replacing a headset.',
      timeLimitSeconds: 600,
      steps: [
        { id: 's1', label: 'Check Sound Settings', hint: 'Open Windows Simulator → Sound to inspect microphone permissions.', tool: 'Windows Simulator', completedBy: ['win:sound'] },
        { id: 's2', label: 'Enable microphone access & reset Teams audio', hint: 'Toggle Microphone Permission ON in Windows Sound or click "Reset Teams Audio" in M365 Lab.', tool: 'Microsoft 365 Lab', completedBy: ['win:enableMic', 'm365:fixTeams'] }
      ]
    },
    {
      id: 'scn-10', number: 10, title: 'Cannot Access Specific Website', difficulty: 'Beginner',
      category: 'Network', priority: 'Low', slaMinutes: 120, xpReward: 140, employeeId: 'emp-11',
      complaint: 'Every internal site works, and my teammates can load vendorportal.com, but my browser shows "Unable to connect to proxy server".',
      background: 'An old testing proxy setting remained enabled in Claire’s Windows network configuration after a security audit.',
      symptoms: ['Local LAN works fine', 'Browser fails with proxy connection error', 'Manual proxy server is unexpectedly enabled'],
      availableTools: ['Windows Simulator', 'Command Prompt', 'Remote Support'],
      rootCauseOptions: ['Misconfigured manual proxy server setting in Windows', 'Broken Ethernet cable', 'Account disabled', 'Print spooler stopped'],
      correctRootCause: 'Misconfigured manual proxy server setting in Windows',
      explanation: 'Disabling the stale manual proxy server setting in Windows Network Settings allows the browser to connect directly again.',
      proTip: 'When one user cannot browse externally while internal apps still work, inspect Proxy settings and browser extensions early.',
      timeLimitSeconds: 600,
      steps: [
        { id: 's1', label: 'Test connectivity via CMD or Network settings', hint: 'Run `ping google.com` or open Windows Simulator → Network.', tool: 'Command Prompt', completedBy: ['cmd:ping', 'win:network'] },
        { id: 's2', label: 'Disable the misconfigured proxy server', hint: 'In Windows Simulator → Network, click "Disable Manual Proxy".', tool: 'Windows Simulator', completedBy: ['win:disableProxy'] }
      ]
    },

    // --- INTERMEDIATE (11–20) ---
    {
      id: 'scn-11', number: 11, title: 'DNS Resolution Failure', difficulty: 'Intermediate',
      category: 'Network', priority: 'High', slaMinutes: 45, xpReward: 200, employeeId: 'emp-02',
      complaint: 'I can ping 8.8.8.8 just fine, but NO websites load by name—neither internal apps nor google.com!',
      background: 'A static DNS entry on LAP-ENG-118 was pointed to a decommissioned server (10.20.99.99) and the local DNS cache holds stale entries.',
      symptoms: ['`ping 8.8.8.8` succeeds (0% loss)', '`ping google.com` fails to resolve host', '`nslookup` times out against 10.20.99.99'],
      availableTools: ['Command Prompt', 'Network Lab', 'Windows Simulator'],
      rootCauseOptions: ['Incorrect DNS server address (10.20.99.99) causing name resolution failure', 'Physical switch failure', 'Account locked in AD', 'Missing M365 license'],
      correctRootCause: 'Incorrect DNS server address (10.20.99.99) causing name resolution failure',
      explanation: 'When IP connectivity works (`ping 8.8.8.8`) but hostnames fail, the fault is DNS. Updating DNS to 10.20.1.10 (or DHCP) and running `ipconfig /flushdns` resolves it.',
      proTip: 'Always isolate IP connectivity vs. name resolution: ping an IP first, then ping a hostname, then run `nslookup`.',
      timeLimitSeconds: 720,
      steps: [
        { id: 's1', label: 'Isolate IP vs DNS with ping and nslookup', hint: 'Run `ping 8.8.8.8`, `ping google.com`, or `nslookup google.com`.', tool: 'Command Prompt', completedBy: ['cmd:ping', 'cmd:nslookup'] },
        { id: 's2', label: 'Correct DNS server to 10.20.1.10', hint: 'Fix DNS in Network Lab (DNS node) or Windows Simulator → Network.', tool: 'Network Lab', completedBy: ['net:fixDns', 'win:fixDns'] },
        { id: 's3', label: 'Flush local DNS resolver cache', hint: 'Run `ipconfig /flushdns` in Command Prompt.', tool: 'Command Prompt', completedBy: ['cmd:flushdns'] }
      ]
    },
    {
      id: 'scn-12', number: 12, title: 'DHCP Not Assigning IP Address (APIPA)', difficulty: 'Intermediate',
      category: 'Network', priority: 'High', slaMinutes: 45, xpReward: 210, employeeId: 'emp-06',
      complaint: 'My warehouse desktop says "Unidentified network — No Internet". I restarted it twice and still nothing works.',
      background: 'WKS-OPS-061 received a 169.254.x.x APIPA address because the local DHCP relay/server service stalled.',
      symptoms: ['`ipconfig` shows 169.254.142.88', 'Default Gateway is blank', 'DHCP server node shows Degraded in Network Lab'],
      availableTools: ['Command Prompt', 'Network Lab', 'Windows Simulator'],
      rootCauseOptions: ['DHCP server failure causing APIPA (169.254.x.x) address', 'Wrong monitor input', 'Expired password', 'Outlook OST corruption'],
      correctRootCause: 'DHCP server failure causing APIPA (169.254.x.x) address',
      explanation: 'Any 169.254.x.x IP indicates the client could not reach DHCP. Restarting the DHCP service in Network Lab and running `ipconfig /release` then `ipconfig /renew` obtains a valid lease.',
      proTip: 'Spot APIPA immediately: `169.254.0.0/16` always means DHCP communication failed.',
      timeLimitSeconds: 720,
      steps: [
        { id: 's1', label: 'Run `ipconfig /all` to spot APIPA address', hint: 'Run `ipconfig /all` in Command Prompt.', tool: 'Command Prompt', completedBy: ['cmd:ipconfig'] },
        { id: 's2', label: 'Restore DHCP server service', hint: 'Open Network Lab, click the DHCP Server node, and click "Restart DHCP Service".', tool: 'Network Lab', completedBy: ['net:fixDhcp'] },
        { id: 's3', label: 'Renew IP lease with `ipconfig /renew`', hint: 'Run `ipconfig /renew` in Command Prompt.', tool: 'Command Prompt', completedBy: ['cmd:renew'] }
      ]
    },
    {
      id: 'scn-13', number: 13, title: 'Outlook Cannot Connect to Exchange', difficulty: 'Intermediate',
      category: 'Microsoft 365', priority: 'High', slaMinutes: 60, xpReward: 200, employeeId: 'emp-07',
      complaint: 'Outlook shows "Disconnected" at the bottom bar and won’t send my contract emails. It says my mailbox exceeded storage limits!',
      background: 'Sarah’s mailbox reached 50.2 / 50.0 GB, putting Exchange transport in a Disconnected / Quota Warning hold.',
      symptoms: ['Outlook status bar says Disconnected', 'Mailbox usage is 50.2 / 50 GB', 'Bounced outgoing emails'],
      availableTools: ['Microsoft 365 Lab', 'Employee Chat', 'Knowledge Base'],
      rootCauseOptions: ['Mailbox storage quota exceeded causing Exchange disconnection', 'Wi-Fi adapter disabled', 'Printer spooler stopped', 'Local hosts file altered'],
      correctRootCause: 'Mailbox storage quota exceeded causing Exchange disconnection',
      explanation: 'Enabling auto-expanding archive / expanding mailbox quota and repairing the Exchange sync restores email flow without deleting legal records.',
      proTip: 'Never delete Legal/Executive emails to free quota — enable Online Archive or expand quota per retention policy.',
      timeLimitSeconds: 720,
      steps: [
        { id: 's1', label: 'Inspect Sarah Abbott’s mailbox in M365 Lab', hint: 'Open Microsoft 365 Lab and select Sarah Abbott.', tool: 'Microsoft 365 Lab', completedBy: ['m365:inspect'] },
        { id: 's2', label: 'Expand mailbox quota / repair Exchange sync', hint: 'Click "Repair Mailbox / Expand Quota" in Microsoft 365 Lab.', tool: 'Microsoft 365 Lab', completedBy: ['m365:repairMailbox'] },
        { id: 's3', label: 'Reconnect Outlook client', hint: 'Click "Reconnect Outlook" in Microsoft 365 Lab.', tool: 'Microsoft 365 Lab', completedBy: ['m365:reconnectOutlook'] }
      ]
    },
    {
      id: 'scn-14', number: 14, title: 'Microsoft 365 License Missing', difficulty: 'Intermediate',
      category: 'Microsoft 365', priority: 'Medium', slaMinutes: 60, xpReward: 190, employeeId: 'emp-14',
      complaint: 'Word, Excel, and Teams suddenly say "Unlicensed Product — Most features have been disabled" when I try to prepare a customer demo.',
      background: 'During a department transfer from EMEA to NA, Luca’s Microsoft 365 E3 license was accidentally unassigned.',
      symptoms: ['Office apps open in read-only mode', 'M365 Admin shows 0 licenses assigned', 'User can still authenticate to Windows'],
      availableTools: ['Microsoft 365 Lab', 'Active Directory', 'Employee Chat'],
      rootCauseOptions: ['Microsoft 365 E3 license removed during department transfer', 'Corrupted disk sectors', 'Bad Ethernet cable', 'Wrong display port'],
      correctRootCause: 'Microsoft 365 E3 license removed during department transfer',
      explanation: 'Assigning the Microsoft 365 E3 license in M365 Admin restores full Office, Teams, and Exchange functionality within minutes.',
      proTip: 'During user transfers or re-provisioning, verify AD groups AND M365 license assignments side-by-side.',
      timeLimitSeconds: 600,
      steps: [
        { id: 's1', label: 'Review Luca Rossi’s license status in M365 Lab', hint: 'Open Microsoft 365 Lab and select Luca Rossi.', tool: 'Microsoft 365 Lab', completedBy: ['m365:inspect'] },
        { id: 's2', label: 'Assign Microsoft 365 E3 license', hint: 'Click "Assign M365 E3 License" on Luca Rossi’s M365 card.', tool: 'Microsoft 365 Lab', completedBy: ['m365:assignLicense'] }
      ]
    },
    {
      id: 'scn-15', number: 15, title: 'Windows Update Failure (0x80070005)', difficulty: 'Intermediate',
      category: 'Windows OS', priority: 'Medium', slaMinutes: 120, xpReward: 210, employeeId: 'emp-12',
      complaint: 'Security compliance flagged my QA workstation because Windows Update keeps failing with error 0x80070005 every night.',
      background: 'Corrupted Windows system files and stuck Update components prevent the cumulative security patch from installing.',
      symptoms: ['Windows Update shows Failed (0x80070005)', 'Compliance alert on WKS-ENG-134', '`sfc /scannow` reports integrity violations'],
      availableTools: ['Command Prompt', 'Windows Simulator', 'Remote Support'],
      rootCauseOptions: ['Corrupted system files and broken Windows Update components', 'Active Directory lockout', 'VPN split-tunnel drop', 'Printer port mismatch'],
      correctRootCause: 'Corrupted system files and broken Windows Update components',
      explanation: 'Running `sfc /scannow` to repair protected system files followed by resetting the Windows Update components fixes error 0x80070005 cleanly.',
      proTip: 'Combine `sfc /scannow` with Windows Update component resets (SoftwareDistribution/catroot2) when patch errors persist.',
      timeLimitSeconds: 720,
      steps: [
        { id: 's1', label: 'Check Windows Update status', hint: 'Open Windows Simulator → Windows Update.', tool: 'Windows Simulator', completedBy: ['win:update'] },
        { id: 's2', label: 'Run `sfc /scannow` to repair system files', hint: 'Execute `sfc /scannow` in Command Prompt.', tool: 'Command Prompt', completedBy: ['cmd:sfc'] },
        { id: 's3', label: 'Reset & rerun Windows Update', hint: 'Click "Repair & Retry Update" in Windows Simulator → Windows Update.', tool: 'Windows Simulator', completedBy: ['win:fixUpdate'] }
      ]
    },
    {
      id: 'scn-16', number: 16, title: 'Shared Network Drive Keeps Disconnecting', difficulty: 'Intermediate',
      category: 'Network', priority: 'Medium', slaMinutes: 90, xpReward: 200, employeeId: 'emp-01',
      complaint: 'My F: Finance drive disconnects randomly and sometimes throws "Group Policy could not apply" when I log back in.',
      background: 'A stale Group Policy preference and expired drive token on WKS-FIN-042 keep dropping the mapped F: share.',
      symptoms: ['F: drive marked Disconnected', 'Group Policy sync stale', 'Manual access to IP works'],
      availableTools: ['Command Prompt', 'Active Directory', 'Windows Simulator'],
      rootCauseOptions: ['Out-of-sync Group Policy driving stale network mapping', 'Missing M365 license', 'Blocked microphone', 'No monitor signal'],
      correctRootCause: 'Out-of-sync Group Policy driving stale network mapping',
      explanation: 'Forcing a Group Policy refresh (`gpupdate /force`) and remapping the share persistently resolves the recurring disconnects.',
      proTip: 'Always run `gpupdate /force` after updating AD group memberships or drive-mapping GPOs.',
      timeLimitSeconds: 720,
      steps: [
        { id: 's1', label: 'Force Group Policy update', hint: 'Run `gpupdate /force` in Command Prompt.', tool: 'Command Prompt', completedBy: ['cmd:gpupdate'] },
        { id: 's2', label: 'Verify & remap shared drive', hint: 'Run `net use` and remap F: drive in Command Prompt.', tool: 'Command Prompt', completedBy: ['cmd:net use map'] }
      ]
    },
    {
      id: 'scn-17', number: 17, title: 'VPN Connection Failure (Remote User)', difficulty: 'Intermediate',
      category: 'Network', priority: 'High', slaMinutes: 45, xpReward: 220, employeeId: 'emp-04',
      complaint: 'I am working from Chicago and our corporate VPN fails right at 80% connecting. I can browse normal websites fine.',
      background: 'David’s account was accidentally dropped from the `VPN-Users` AD security group AND his local VPN client needs a reconnect.',
      symptoms: ['Normal internet works', 'VPN fails authentication at 80%', 'User missing VPN-Users group membership in AD'],
      availableTools: ['Active Directory', 'Windows Simulator', 'Employee Chat'],
      rootCauseOptions: ['User missing VPN-Users Active Directory group membership', 'Switch port offline in HQ', 'Broken printer spooler', 'Wrong display input'],
      correctRootCause: 'User missing VPN-Users Active Directory group membership',
      explanation: 'Re-adding David Okafor to the `VPN-Users` security group restores RADIUS/SSO authorization so the VPN client connects normally.',
      proTip: 'When a remote user can browse the internet but fails VPN authentication, immediately check group membership and MFA state.',
      timeLimitSeconds: 720,
      steps: [
        { id: 's1', label: 'Check David Okafor’s groups in Active Directory', hint: 'Open Active Directory and inspect dokafor.', tool: 'Active Directory', completedBy: ['ad:inspect:dokafor'] },
        { id: 's2', label: 'Add dokafor to VPN-Users group', hint: 'Add "VPN-Users" in David Okafor’s Group Memberships panel.', tool: 'Active Directory', completedBy: ['ad:addGroup:VPN-Users'] },
        { id: 's3', label: 'Reconnect corporate VPN', hint: 'In Windows Simulator → Network, click "Reconnect VPN".', tool: 'Windows Simulator', completedBy: ['win:connectVpn'] }
      ]
    },
    {
      id: 'scn-18', number: 18, title: 'Application Installation Failure', difficulty: 'Intermediate',
      category: 'Software', priority: 'Medium', slaMinutes: 90, xpReward: 200, employeeId: 'emp-12',
      complaint: 'Every time I try to install the new Cypress Desktop tool, it fails with "Another installation is already in progress (Error 1618)".',
      background: 'A stuck `msiexec.exe` Windows Installer transaction locked the installation mutex after a cancelled update.',
      symptoms: ['MSI Error 1618 on every installer launch', 'Stuck msiexec.exe process running', 'Other applications run normally'],
      availableTools: ['Command Prompt', 'Windows Simulator', 'Remote Support'],
      rootCauseOptions: ['Hung Windows Installer process (msiexec.exe) holding mutex lock', 'DNS failure', 'Account disabled', 'Mailbox quota full'],
      correctRootCause: 'Hung Windows Installer process (msiexec.exe) holding mutex lock',
      explanation: 'Terminating the orphaned `msiexec.exe` process releases the Windows Installer lock so new software installations succeed.',
      proTip: 'MSI Error 1618 almost always points to a stuck background `msiexec.exe` or active Windows Update installation.',
      timeLimitSeconds: 720,
      steps: [
        { id: 's1', label: 'Identify stuck installer via `tasklist` or Apps', hint: 'Run `tasklist` in Command Prompt or check Windows Simulator → Installed Apps.', tool: 'Command Prompt', completedBy: ['cmd:tasklist', 'win:apps'] },
        { id: 's2', label: 'Clear installer lock', hint: 'Click "Terminate Hung Installer (msiexec)" in Windows Simulator → Installed Apps or run `taskkill /im msiexec.exe`.', tool: 'Windows Simulator', completedBy: ['win:clearInstaller', 'cmd:taskkill'] }
      ]
    },
    {
      id: 'scn-19', number: 19, title: 'Cannot Access Network Printer (Wrong Port)', difficulty: 'Intermediate',
      category: 'Printers', priority: 'Medium', slaMinutes: 90, xpReward: 200, employeeId: 'emp-10',
      complaint: 'The finance printer was replaced over the weekend and now my PC shows it as Offline even though everyone else can print to it.',
      background: 'The new printer uses IP `10.20.4.55`, while Rohan’s TCP/IP printer port is still pointing to the old address `10.20.4.49`.',
      symptoms: ['Printer appears Offline only on WKS-FIN-047', 'Other Finance users print fine', 'TCP/IP port mismatches the new printer IP'],
      availableTools: ['Windows Simulator', 'Command Prompt', 'Remote Support'],
      rootCauseOptions: ['Standard TCP/IP printer port pointing to old printer IP', 'Disabled Wi-Fi adapter', 'Account locked', 'Corrupted hosts file'],
      correctRootCause: 'Standard TCP/IP printer port pointing to old printer IP',
      explanation: 'Updating the printer port configuration to match the new printer’s static IP (`10.20.4.55`) brings the queue right back online.',
      proTip: 'When only ONE workstation sees a network printer as Offline, check the TCP/IP port IP or WSD binding.',
      timeLimitSeconds: 720,
      steps: [
        { id: 's1', label: 'Inspect Printers & Scanners configuration', hint: 'Open Windows Simulator → Printers & Scanners.', tool: 'Windows Simulator', completedBy: ['win:printers'] },
        { id: 's2', label: 'Update TCP/IP printer port', hint: 'Click "Update Printer Port to 10.20.4.55".', tool: 'Windows Simulator', completedBy: ['win:fixPrinterPort'] }
      ]
    },
    {
      id: 'scn-20', number: 20, title: 'Workstation Repeatedly Disconnects from Network', difficulty: 'Intermediate',
      category: 'Network', priority: 'High', slaMinutes: 60, xpReward: 220, employeeId: 'emp-09',
      complaint: 'My Ethernet connection drops every few minutes and comes back a minute later—it keeps kicking me out of design reviews!',
      background: 'A loose/faulty patch cable and flapping switch link on WKS-DES-023 cause intermittent packet loss.',
      symptoms: ['Network Lab shows Switch link Degraded', 'Intermittent cable disconnected alerts', 'Frequent packet drops on ping'],
      availableTools: ['Network Lab', 'Command Prompt', 'Windows Simulator'],
      rootCauseOptions: ['Faulty/loose physical Ethernet cable causing flapping switch port', 'Missing M365 license', 'Stuck print job', 'Expired password'],
      correctRootCause: 'Faulty/loose physical Ethernet cable causing flapping switch port',
      explanation: 'Reseating/replacing the faulty patch cable and stabilizing the switch port restores continuous 1 Gbps connectivity.',
      proTip: 'Check link lights, patch cable integrity, and switch port error counters whenever a workstation flaps intermittently.',
      timeLimitSeconds: 720,
      steps: [
        { id: 's1', label: 'Inspect physical link in Network Lab', hint: 'Open Network Lab and look at the Workstation ↔ Switch link.', tool: 'Network Lab', completedBy: ['net:inspect', 'cmd:ping'] },
        { id: 's2', label: 'Reseat / replace faulty Ethernet cable', hint: 'Click "Replace Patch Cable / Reconnect Port" in Network Lab or Windows Network.', tool: 'Network Lab', completedBy: ['net:fixCable', 'win:fixCable'] }
      ]
    },

    // --- ADVANCED (21–25) ---
    {
      id: 'scn-21', number: 21, title: 'Diagnose Intermittent Network & Routing Issue', difficulty: 'Advanced',
      category: 'Network', priority: 'Critical', slaMinutes: 30, xpReward: 320, employeeId: 'emp-02',
      complaint: 'External requests time out after hop 1 and internal routes stall sporadically! Half the lab cannot reach cloud APIs reliably.',
      background: 'A misconfigured default gateway (`10.20.1.254` unreachable) plus stale DNS cache is dropping outbound traffic.',
      symptoms: ['`tracert 8.8.8.8` drops after local hop', 'Gateway node Degraded in Network Lab', 'Name resolution intermittently fails'],
      availableTools: ['Command Prompt', 'Network Lab', 'Windows Simulator'],
      rootCauseOptions: ['Misconfigured/degraded default gateway paired with stale DNS cache', 'Monitor cable unplugged', 'Forgotten password', 'Printer spooler stopped'],
      correctRootCause: 'Misconfigured/degraded default gateway paired with stale DNS cache',
      explanation: 'Using `tracert` identifies the exact failing hop at the gateway. Restoring the router/gateway interface, ensuring DNS is healthy, and flushing cache resolves the outage.',
      proTip: '`tracert` is essential for pinpointing whether packet loss begins at your LAN, the default gateway, or upstream ISP hops.',
      timeLimitSeconds: 900,
      steps: [
        { id: 's1', label: 'Trace route to 8.8.8.8', hint: 'Run `tracert 8.8.8.8` in Command Prompt.', tool: 'Command Prompt', completedBy: ['cmd:tracert'] },
        { id: 's2', label: 'Repair Router / Default Gateway node', hint: 'In Network Lab, click the Gateway/Router node and click "Restore Gateway Route".', tool: 'Network Lab', completedBy: ['net:fixGateway'] },
        { id: 's3', label: 'Flush DNS and verify connectivity', hint: 'Run `ipconfig /flushdns` and `ping google.com`.', tool: 'Command Prompt', completedBy: ['cmd:flushdns'] }
      ]
    },
    {
      id: 'scn-22', number: 22, title: 'Investigate Suspected Compromised Account', difficulty: 'Advanced',
      category: 'Security', priority: 'Critical', slaMinutes: 15, xpReward: 350, requiresEscalation: true, employeeId: 'emp-11',
      complaint: 'I just received 6 MFA push prompts I did NOT trigger, and someone sent a wire-transfer email from my account to an external vendor!',
      background: 'Executive VP Claire Miller’s account shows High Risk in AD with anomalous sign-ins. L1/L2 must contain immediately AND escalate to SecOps.',
      symptoms: ['Unsolicited MFA push notifications', 'Unauthorized outbound email sent', 'AD Risk Flag: HIGH'],
      availableTools: ['Active Directory', 'Microsoft 365 Lab', 'Employee Chat'],
      rootCauseOptions: ['Active account compromise requiring immediate containment & SecOps escalation', 'Normal Outlook sync lag', 'Bad Ethernet cable', 'Monitor brightness low'],
      correctRootCause: 'Active account compromise requiring immediate containment & SecOps escalation',
      explanation: 'For suspected account compromise: disable/lock sign-in immediately, reset the password, block M365 sign-ins, preserve evidence, AND escalate the ticket to Security Operations (SecOps).',
      proTip: 'Never simply reset a password and close a suspected compromise ticket — contain first, block active sessions, and ALWAYS escalate to SecOps.',
      timeLimitSeconds: 900,
      steps: [
        { id: 's1', label: 'Disable compromised AD account or reset password', hint: 'In Active Directory, select Claire Miller and disable account or reset password immediately.', tool: 'Active Directory', completedBy: ['ad:disable:cmiller', 'ad:resetPassword:cmiller'] },
        { id: 's2', label: 'Block active M365 sign-in sessions', hint: 'In Microsoft 365 Lab, select Claire Miller and click "Block Sign-In / Revoke Sessions".', tool: 'Microsoft 365 Lab', completedBy: ['m365:blockSignIn'] },
        { id: 's3', label: 'Escalate ticket to SecOps', hint: 'In the Ticket Detail modal, click "Escalate to L2 / SecOps".', tool: 'Ticket', completedBy: ['ticket:escalated'] }
      ]
    },
    {
      id: 'scn-23', number: 23, title: 'Troubleshoot Group Policy & Hosts Tampering', difficulty: 'Advanced',
      category: 'Windows OS', priority: 'High', slaMinutes: 60, xpReward: 300, employeeId: 'emp-07',
      complaint: 'Internal portal `intranet.meridiancorp.local` redirects to a broken IP address, and my security policies haven’t refreshed in days.',
      background: 'A stray test override was left in `C:\\Windows\\System32\\drivers\\etc\\hosts` and Group Policy is out of sync.',
      symptoms: ['`intranet.meridiancorp.local` resolves to 127.0.0.1', 'Other users access intranet normally', 'GPO refresh overdue'],
      availableTools: ['Command Prompt', 'Windows Simulator', 'Knowledge Base'],
      rootCauseOptions: ['Corrupted local hosts file override combined with stale Group Policy', 'Empty toner cartridge', 'Disabled speaker volume', 'Missing license'],
      correctRootCause: 'Corrupted local hosts file override combined with stale Group Policy',
      explanation: 'Resetting the local hosts file removes the rogue static override, and running `gpupdate /force` plus `ipconfig /flushdns` brings policies and resolution back in line.',
      proTip: 'Remember Windows DNS resolution order checks the local `hosts` file BEFORE querying DNS servers!',
      timeLimitSeconds: 900,
      steps: [
        { id: 's1', label: 'Check name resolution via nslookup', hint: 'Run `nslookup intranet.meridiancorp.local` in Command Prompt.', tool: 'Command Prompt', completedBy: ['cmd:nslookup'] },
        { id: 's2', label: 'Repair local hosts file', hint: 'In Windows Simulator → Network, click "Reset Hosts File".', tool: 'Windows Simulator', completedBy: ['win:repairHosts'] },
        { id: 's3', label: 'Force Group Policy update', hint: 'Run `gpupdate /force` in Command Prompt.', tool: 'Command Prompt', completedBy: ['cmd:gpupdate'] }
      ]
    },
    {
      id: 'scn-24', number: 24, title: 'Investigate Severe Application Performance Issue', difficulty: 'Advanced',
      category: 'Software', priority: 'High', slaMinutes: 60, xpReward: 300, employeeId: 'emp-12',
      complaint: 'Our automated test suite and IDE grind to a halt every afternoon. Disk sits at 100% and Windows throws intermittent file corruption warnings.',
      background: 'A runaway process (`telemetry_agent.exe`) combined with minor NTFS disk errors is saturating I/O on WKS-ENG-134.',
      symptoms: ['Disk usage pinned at 100%', 'Slow file reads and timeouts', 'Disk check reports pending sector errors'],
      availableTools: ['Command Prompt', 'Windows Simulator', 'Remote Support'],
      rootCauseOptions: ['Runaway telemetry process + NTFS file system errors causing 100% disk usage', 'Account locked out', 'Wrong monitor input', 'DHCP lease missing'],
      correctRootCause: 'Runaway telemetry process + NTFS file system errors causing 100% disk usage',
      explanation: 'Terminating the runaway process immediately relieves I/O saturation, and running `chkdsk` schedules/repairs the file system errors.',
      proTip: 'Pair `tasklist` / Resource Monitor inspection with `chkdsk` and `sfc /scannow` before blaming SSD hardware.',
      timeLimitSeconds: 900,
      steps: [
        { id: 's1', label: 'Identify runaway process with `tasklist`', hint: 'Run `tasklist` in Command Prompt.', tool: 'Command Prompt', completedBy: ['cmd:tasklist'] },
        { id: 's2', label: 'Kill runaway process & run `chkdsk`', hint: 'Run `taskkill /im telemetry_agent.exe` and `chkdsk` in Command Prompt.', tool: 'Command Prompt', completedBy: ['cmd:taskkill', 'cmd:chkdsk'] },
        { id: 's3', label: 'Disable heavy startup apps', hint: 'Click "Disable Unnecessary Startup Apps" in Windows Simulator → Installed Apps.', tool: 'Windows Simulator', completedBy: ['win:disableStartup'] }
      ]
    },
    {
      id: 'scn-25', number: 25, title: 'Diagnose Multi-User Floor 4 Network Outage', difficulty: 'Advanced',
      category: 'Network', priority: 'Critical', slaMinutes: 20, xpReward: 400, requiresEscalation: false, employeeId: 'emp-01',
      complaint: 'URGENT: Nobody on Floor 4 (Finance & Procurement) can reach the internet or internal apps! Multiple people are walking over to IT right now.',
      background: 'Core Floor 4 Switch uplink dropped AND the backup DHCP + DNS services entered Degraded state after a brief power blink.',
      symptoms: ['Multiple Floor 4 users impacted simultaneously', 'Core Switch, DHCP, and DNS nodes show Offline/Degraded', 'APIPA addresses and DNS timeouts across Floor 4'],
      availableTools: ['Network Lab', 'Command Prompt', 'Knowledge Base'],
      rootCauseOptions: ['Cascading infrastructure outage across Floor 4 Switch, DHCP, and DNS after power blink', 'Single user forgot password', 'Single printer offline', 'Teams mic muted'],
      correctRootCause: 'Cascading infrastructure outage across Floor 4 Switch, DHCP, and DNS after power blink',
      explanation: 'For multi-user outages, triage infrastructure from core outward: restore Switch uplink → restore DHCP → restore DNS → verify gateway & client IP lease renewal.',
      proTip: 'Always communicate proactively during P1 outages and document the exact recovery sequence for the Post-Incident Review (PIR).',
      timeLimitSeconds: 900,
      steps: [
        { id: 's1', label: 'Restore Floor 4 Core Switch uplink', hint: 'Open Network Lab, select Switch, and click "Restore Switch Uplink".', tool: 'Network Lab', completedBy: ['net:fixSwitch'] },
        { id: 's2', label: 'Restore DHCP & DNS servers', hint: 'In Network Lab, click DHCP Server and DNS Server and restore both services.', tool: 'Network Lab', completedBy: ['net:fixDhcp', 'net:fixDns'] },
        { id: 's3', label: 'Renew IP and verify ping to 8.8.8.8', hint: 'Run `ipconfig /renew` and `ping 8.8.8.8` in Command Prompt.', tool: 'Command Prompt', completedBy: ['cmd:renew'] }
      ]
    }
  ];

  const BADGES = [
    { id: 'first-ticket', name: 'First Ticket Resolved', description: 'Resolve your very first IT support incident.', icon: 'award', color: '#2563eb' },
    { id: 'network-pro', name: 'Network Troubleshooter', description: 'Resolve 2 or more Network incidents.', icon: 'wifi', color: '#0891b2' },
    { id: 'windows-spec', name: 'Windows Support Specialist', description: 'Resolve 2 or more Windows OS or Software incidents.', icon: 'monitor', color: '#0284c7' },
    { id: 'ad-tech', name: 'Active Directory Technician', description: 'Resolve 2 or more Account & Access incidents.', icon: 'users', color: '#059669' },
    { id: 'm365-spec', name: 'Microsoft 365 Specialist', description: 'Resolve 2 or more Microsoft 365 incidents.', icon: 'cloud', color: '#d97706' },
    { id: 'sla-champ', name: 'SLA Champion', description: 'Score 90% or higher on a resolved incident.', icon: 'zap', color: '#16a34a' },
    { id: 'sec-responder', name: 'Security Responder', description: 'Contain and properly escalate a suspected compromise.', icon: 'shield', color: '#dc2626' },
    { id: 'master-tech', name: 'Senior L2 Technician', description: 'Earn 1,000+ total XP across training scenarios.', icon: 'trophy', color: '#b45309' }
  ];

  const KB_ARTICLES = [
    {
      id: 'kb-01', title: 'Essential Windows Networking Commands Cheat Sheet', category: 'Common Commands',
      tags: ['cmd', 'ipconfig', 'ping', 'nslookup', 'tracert', 'dns', 'dhcp'], readTime: '4 min',
      summary: 'Quick-reference guide for diagnosing IP, DHCP, gateway, and DNS faults from Windows Command Prompt.',
      sections: [
        { heading: 'Inspect IP & Lease Details', content: 'Always start by confirming the host has a valid corporate IP, subnet mask, default gateway, and DNS server. Watch for 169.254.x.x (APIPA), which means DHCP failed.', command: 'ipconfig /all' },
        { heading: 'Renew Lease & Flush DNS Cache', content: 'Release and renew DHCP leases after fixing DHCP scope or relay issues. Flush DNS after updating server records or repairing a hosts file.', command: 'ipconfig /release && ipconfig /renew && ipconfig /flushdns' },
        { heading: 'Isolate IP vs. Name Resolution', content: 'Ping an external IP first. If 8.8.8.8 succeeds but google.com fails, the problem is DNS — verify using nslookup.', command: 'ping 8.8.8.8\nnslookup google.com' },
        { heading: 'Trace Routing Hops', content: 'Use tracert to locate the exact router hop where packets drop during intermittent or multi-user outages.', command: 'tracert 8.8.8.8' }
      ]
    },
    {
      id: 'kb-02', title: 'Troubleshooting Active Directory Account Lockouts', category: 'Active Directory',
      tags: ['ad', 'locked', 'password', 'badpwdcount', 'net user'], readTime: '5 min',
      summary: 'How to safely verify user identity, unlock accounts, and eliminate recurring lockout loops.',
      sections: [
        { heading: 'Verify Identity First', content: 'Before unlocking or resetting any password, confirm the caller’s identity via manager verification, HR record, or registered phone callback.' },
        { heading: 'Check Lockout Status', content: 'Inspect Account Active, Account Locked, and Bad Password Count in ADUC or via Command Prompt.', command: 'net user <username> /domain' },
        { heading: 'Prevent Repeat Lockouts', content: 'Ask whether the user recently changed their password and still has the old password cached on a smartphone (Mail/Wi-Fi), tablet, secondary laptop, or scheduled task.' }
      ]
    },
    {
      id: 'kb-03', title: 'Resolving APIPA (169.254.x.x) & DHCP Failures', category: 'Networking',
      tags: ['dhcp', 'apipa', '169.254', 'ipconfig', 'network'], readTime: '5 min',
      summary: 'Step-by-step triage when Windows assigns an Automatic Private IP Address instead of a corporate lease.',
      sections: [
        { heading: 'Identify APIPA', content: 'When a Windows host receives no response from a DHCP server during the DORA process (Discover, Offer, Request, Acknowledge), it self-assigns an IP in 169.254.0.0/16 with no default gateway.' },
        { heading: 'Remediation Steps', content: 'Verify physical link and switch port status → verify the DHCP Server service is running → renew the client lease.', command: 'ipconfig /renew' }
      ]
    },
    {
      id: 'kb-04', title: 'Windows Print Spooler & Network Printer Recovery', category: 'Printers',
      tags: ['printer', 'spooler', 'queue', 'tcp/ip', 'port'], readTime: '4 min',
      summary: 'Clear jammed queues, restart the Print Spooler service, and fix mismatched TCP/IP printer ports.',
      sections: [
        { heading: 'Stuck Print Jobs', content: 'Clear corrupted spool jobs before restarting the service so the bad job does not immediately crash the spooler again.', command: 'net stop spooler\nnet start spooler' },
        { heading: 'Single User Shows Offline', content: 'If coworkers can print to a shared printer while one user sees Offline, compare the Standard TCP/IP port address in Printer Properties against the printer’s active IP.' }
      ]
    },
    {
      id: 'kb-05', title: 'Microsoft 365 Outlook, Mailbox Quota & Licensing', category: 'Microsoft 365',
      tags: ['m365', 'outlook', 'exchange', 'license', 'teams', 'onedrive'], readTime: '6 min',
      summary: 'Common fixes for unlicensed Office apps, full Exchange mailboxes, and Teams microphone permissions.',
      sections: [
        { heading: 'Check OWA First', content: 'Always test Outlook on the web (OWA). If OWA works, the mailbox is healthy and the issue is local to the Outlook desktop profile.' },
        { heading: 'Unlicensed Product Warning', content: 'Confirm an active M365 E3/E5 license is assigned in the Microsoft 365 Admin Center, especially after department transfers.' },
        { heading: 'Teams Audio Troubleshooting', content: 'Check OS Privacy → Microphone permissions for desktop apps, confirm mute state, and verify the active input device in Teams Settings.' }
      ]
    },
    {
      id: 'kb-06', title: 'Windows System File & Update Error Recovery', category: 'Windows',
      tags: ['windows', 'sfc', 'chkdsk', '0x80070005', 'update', 'slow'], readTime: '5 min',
      summary: 'Repair protected OS files, NTFS disk errors, stuck MSI installers, and Windows Update error 0x80070005.',
      sections: [
        { heading: 'System File Checker', content: 'Scans and repairs corrupted Windows system binaries often linked to update failures.', command: 'sfc /scannow' },
        { heading: 'Check Disk', content: 'Detects and repairs file system metadata and bad sector issues causing slow I/O.', command: 'chkdsk' },
        { heading: 'MSI Error 1618', content: 'Inspect running processes via tasklist and terminate hung msiexec.exe instances before retrying software installation.', command: 'tasklist\ntaskkill /im msiexec.exe' }
      ]
    },
    {
      id: 'kb-07', title: 'Hardware Triage: No Signal, Docks & Peripherals', category: 'Hardware',
      tags: ['hardware', 'monitor', 'no signal', 'displayport', 'hdmi'], readTime: '3 min',
      summary: 'Fast Layer-1 verification steps before dispatching field support or ordering replacement hardware.',
      sections: [
        { heading: 'Monitor "No Signal"', content: 'Verify PC power LED, confirm monitor input source matches the attached cable (DisplayPort vs HDMI-1/HDMI-2), test a known-good cable, and check dock power delivery.' }
      ]
    },
    {
      id: 'kb-08', title: 'Writing Professional IT Help Desk Ticket Notes', category: 'Ticket Documentation',
      tags: ['documentation', 'notes', 'resolution', 'sla', 'escalation'], readTime: '4 min',
      summary: 'Real-world template for crisp internal notes, escalation handoffs, and resolution summaries.',
      sections: [
        { heading: 'The 4-Part Resolution Formula', content: 'Include: (1) Issue Verified, (2) Diagnostic Steps Taken, (3) Root Cause & Fix Applied, and (4) Verification with User. Example: "Confirmed erostova locked in AD (badPwdCount: 5) due to stale phone Exchange password. Unlocked account, confirmed user updated iPhone credentials, verified successful Windows logon."' },
        { heading: 'Escalation Best Practice', content: 'Never escalate with "Doesn’t work." Always attach symptoms, affected scope, commands run, and any containment actions already performed (crucial for SecOps).' }
      ]
    },
    {
      id: 'kb-09', title: 'Core IT Support Terminology Glossary', category: 'IT Terminology',
      tags: ['glossary', 'sla', 'apipa', 'dns', 'dhcp', 'gpo', 'mfa', 'ou'], readTime: '5 min',
      summary: 'Definitions of essential enterprise help desk acronyms you will encounter every day.',
      sections: [
        { heading: 'SLA (Service Level Agreement)', content: 'Agreed maximum response and resolution time window based on incident priority (Critical, High, Medium, Low).' },
        { heading: 'APIPA', content: 'Automatic Private IP Addressing (169.254.x.x) assigned by Windows when no DHCP server responds.' },
        { heading: 'GPO (Group Policy Object)', content: 'Active Directory policies defining security rules, mapped drives, printers, and settings across domain computers.' },
        { heading: 'OU (Organizational Unit)', content: 'Logical container in AD used to organize users, computers, and apply Group Policies.' }
      ]
    }
  ];

  const API = { EMPLOYEES, ALL_AD_GROUPS, SCENARIOS, BADGES, KB_ARTICLES };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.ITLabData = API;
})(typeof window !== 'undefined' ? window : globalThis);
