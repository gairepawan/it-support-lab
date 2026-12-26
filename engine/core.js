/* IT Support Lab — State-Driven Simulation, Command Prompt, Chat & Scoring Engine */
(function (root) {
  function getData() {
    if (typeof module !== 'undefined' && module.exports) return require('./data.js');
    return root.ITLabData;
  }

  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }

  function getEmployee(id) {
    return getData().EMPLOYEES.find(e => e.id === id) || getData().EMPLOYEES[0];
  }

  function getScenario(id) {
    return getData().SCENARIOS.find(s => s.id === id) || getData().SCENARIOS[0];
  }

  function buildInitialLabState(scenarioId) {
    const { EMPLOYEES } = getData();
    const scenario = getScenario(scenarioId);
    const emp = getEmployee(scenario.employeeId);

    const adUsers = EMPLOYEES.map((e, i) => ({
      ...clone(e),
      enabled: true,
      locked: false,
      passwordExpired: false,
      badPasswordCount: i % 3 === 0 ? 1 : 0,
      lastLogon: i % 2 === 0 ? 'Today, 08:42 AM' : 'Yesterday, 05:19 PM',
      mfaEnabled: true,
      riskFlag: 'none',
    }));

    const m365Users = {};
    EMPLOYEES.forEach((e, i) => {
      m365Users[e.username] = {
        upn: e.email,
        displayName: e.fullName,
        licenses: e.department === 'Executive' ? ['Microsoft 365 E5'] : ['Microsoft 365 E3'],
        mailboxStatus: 'Healthy',
        mailboxUsedGb: 8.4 + ((i * 3.1) % 22),
        mailboxLimitGb: 50,
        oneDriveUsedGb: 42 + ((i * 19) % 180),
        oneDriveLimitGb: 1024,
        teamsAudioStatus: 'OK',
        outlookConnected: true,
        signInBlocked: false,
      };
    });

    const endpoint = {
      hostname: emp.deviceName,
      osVersion: 'Windows 11 Enterprise 23H2 (Build 22631.4602)',
      username: emp.username,
      ip: '10.20.4.118',
      subnet: '255.255.255.0',
      gateway: '10.20.4.1',
      dns: '10.20.1.10',
      dhcpEnabled: true,
      adapterName: emp.deviceName.startsWith('LAP') ? 'Intel Wi-Fi 6E AX211' : 'Realtek PCIe GbE Controller',
      adapterEnabled: true,
      wifiConnected: emp.deviceName.startsWith('LAP'),
      cableConnected: !emp.deviceName.startsWith('LAP'),
      vpnConnected: emp.location.startsWith('Remote'),
      vpnIssue: false,
      sharedDriveMapped: true,
      sharedDrivePath: emp.department === 'Finance' ? '\\\\fileserver01\\Finance' : '\\\\fileserver01\\Warehouse',
      sharedDriveLetter: emp.department === 'Finance' ? 'F:' : 'S:',
      sharedDriveError: null,
      printerName: emp.department === 'Finance' ? 'HP LaserJet Enterprise M611 (4F)' : 'Brother HL-L6400DW (Ops)',
      printerPort: '10.20.4.55',
      printerTargetPort: '10.20.4.55',
      printerStatus: 'Ready',
      spoolerRunning: true,
      printerJobs: 0,
      displayConnected: true,
      displayInput: 'DisplayPort',
      displayExpectedInput: 'DisplayPort',
      micPermission: true,
      audioOutputMuted: false,
      cpuUsage: 14,
      ramUsage: 42,
      diskUsage: 12,
      startupAppsHigh: false,
      corruptSystemFiles: false,
      diskErrors: false,
      windowsUpdateStatus: 'Up to date',
      gpoOutOfSync: false,
      proxyEnabled: false,
      proxyServer: '10.99.99.10:8080',
      hostsCorrupted: false,
      installerLocked: false,
      appSlowProcess: null,
      remoteSessionActive: false,
    };

    const networkNodes = [
      { id: 'workstation', label: emp.deviceName, ip: endpoint.ip, status: 'online', details: 'Endpoint NIC healthy' },
      { id: 'switch', label: 'Core Switch 4F', ip: '10.20.4.2', status: 'online', details: '1 Gbps full duplex — 0 CRC errors' },
      { id: 'router', label: 'Edge Router', ip: '10.20.4.1', status: 'online', details: 'Default gateway forwarding normally' },
      { id: 'dhcp', label: 'DHCP Server', ip: '10.20.1.11', status: 'online', details: 'Scope 10.20.4.0/24 — 72% available' },
      { id: 'dns', label: 'DNS Server', ip: '10.20.1.10', status: 'online', details: 'meridiancorp.local zone responding (4 ms)' },
      { id: 'gateway', label: 'Internet Gateway', ip: '203.0.113.1', status: 'online', details: 'Dual-WAN fiber uplink active (12 ms)' },
    ];

    const u = adUsers.find(x => x.username === emp.username);
    const m = m365Users[emp.username];
    const node = id => networkNodes.find(n => n.id === id);

    // Apply authentic broken initial state for each of the 25 scenarios
    switch (scenario.id) {
      case 'scn-01':
        u.passwordExpired = true;
        break;
      case 'scn-02':
        u.locked = true;
        u.badPasswordCount = 5;
        break;
      case 'scn-03':
        endpoint.adapterEnabled = false;
        endpoint.wifiConnected = false;
        endpoint.ip = 'Media disconnected';
        endpoint.gateway = '';
        node('workstation').status = 'offline';
        node('workstation').ip = 'Disconnected';
        node('workstation').details = 'Wi-Fi adapter is disabled';
        break;
      case 'scn-04':
        endpoint.spoolerRunning = false;
        endpoint.printerStatus = 'Spooler Stopped';
        endpoint.printerJobs = 4;
        break;
      case 'scn-05':
        m.outlookConnected = false;
        m.mailboxStatus = 'Sync Error';
        break;
      case 'scn-06':
        endpoint.startupAppsHigh = true;
        endpoint.cpuUsage = 96;
        endpoint.ramUsage = 91;
        endpoint.appSlowProcess = 'CreativeUpdater.exe';
        break;
      case 'scn-07':
        endpoint.sharedDriveMapped = false;
        endpoint.sharedDriveLetter = 'S:';
        endpoint.sharedDrivePath = '\\\\fileserver01\\Warehouse';
        endpoint.sharedDriveError = 'System error 67: Network path disconnected';
        break;
      case 'scn-08':
        endpoint.displayConnected = false;
        endpoint.displayInput = 'HDMI-2';
        endpoint.displayExpectedInput = 'DisplayPort';
        break;
      case 'scn-09':
        endpoint.micPermission = false;
        m.teamsAudioStatus = 'Muted/Blocked';
        break;
      case 'scn-10':
        endpoint.proxyEnabled = true;
        break;
      case 'scn-11':
        endpoint.dns = '10.20.99.99';
        endpoint.dhcpEnabled = false;
        node('dns').status = 'degraded';
        node('dns').details = 'Client pointing to decommissioned DNS 10.20.99.99';
        break;
      case 'scn-12':
        endpoint.ip = '169.254.142.88';
        endpoint.subnet = '255.255.0.0';
        endpoint.gateway = '';
        endpoint.dns = '';
        node('dhcp').status = 'offline';
        node('dhcp').details = 'DHCP Server service stopped — clients falling back to APIPA';
        node('workstation').status = 'degraded';
        node('workstation').ip = '169.254.142.88';
        node('workstation').details = 'APIPA self-assigned address (no DHCP lease)';
        break;
      case 'scn-13':
        m.mailboxUsedGb = 50.2;
        m.mailboxLimitGb = 50;
        m.mailboxStatus = 'Quota Warning';
        m.outlookConnected = false;
        break;
      case 'scn-14':
        m.licenses = [];
        m.outlookConnected = false;
        break;
      case 'scn-15':
        endpoint.corruptSystemFiles = true;
        endpoint.windowsUpdateStatus = 'Failed (0x80070005)';
        break;
      case 'scn-16':
        endpoint.gpoOutOfSync = true;
        endpoint.sharedDriveMapped = false;
        endpoint.sharedDriveLetter = 'F:';
        endpoint.sharedDrivePath = '\\\\fileserver01\\Finance';
        endpoint.sharedDriveError = 'Disconnected — stale GPO mapping';
        break;
      case 'scn-17':
        u.groups = u.groups.filter(g => g !== 'VPN-Users');
        endpoint.vpnConnected = false;
        endpoint.vpnIssue = true;
        break;
      case 'scn-18':
        endpoint.installerLocked = true;
        endpoint.appSlowProcess = 'msiexec.exe';
        break;
      case 'scn-19':
        endpoint.printerPort = '10.20.4.49';
        endpoint.printerTargetPort = '10.20.4.55';
        endpoint.printerStatus = 'Offline';
        break;
      case 'scn-20':
        endpoint.cableConnected = false;
        node('switch').status = 'degraded';
        node('switch').details = 'Port Gi1/0/14 flapping — CRC errors detected';
        node('workstation').status = 'degraded';
        node('workstation').details = 'Physical Ethernet link unstable';
        break;
      case 'scn-21':
        endpoint.gateway = '10.20.4.254';
        node('router').status = 'degraded';
        node('router').details = 'Routing table drop on default gateway interface';
        node('gateway').status = 'offline';
        node('gateway').details = 'Upstream hop unreachable from LAN';
        break;
      case 'scn-22':
        u.riskFlag = 'high';
        u.lastLogon = 'Today, 07:58 AM (Lagos, NG — anomalous)';
        m.signInBlocked = false;
        break;
      case 'scn-23':
        endpoint.hostsCorrupted = true;
        endpoint.gpoOutOfSync = true;
        break;
      case 'scn-24':
        endpoint.diskUsage = 100;
        endpoint.cpuUsage = 88;
        endpoint.diskErrors = true;
        endpoint.startupAppsHigh = true;
        endpoint.appSlowProcess = 'telemetry_agent.exe';
        break;
      case 'scn-25':
        endpoint.ip = '169.254.88.14';
        endpoint.gateway = '';
        endpoint.dns = '';
        node('switch').status = 'offline';
        node('switch').details = 'Uplink port down after power blink';
        node('dhcp').status = 'offline';
        node('dhcp').details = 'DHCP service halted';
        node('dns').status = 'degraded';
        node('dns').details = 'Forwarder cache stalled';
        node('workstation').status = 'offline';
        node('workstation').ip = '169.254.88.14';
        node('workstation').details = 'Floor 4 outage — awaiting switch & DHCP recovery';
        break;
    }

    return {
      endpoint,
      networkNodes,
      adUsers,
      m365Users,
      actionsPerformed: [],
      commandsRun: [],
      hintsUsed: 0,
      wrongAttempts: 0,
      unnecessaryActions: 0,
      discoveredClues: [],
      scenarioResolvedInLab: false,
    };
  }

  function recordAction(labState, tag) {
    if (!labState.actionsPerformed.includes(tag)) labState.actionsPerformed.push(tag);
  }

  function isNetworkUp(labState) {
    const ep = labState.endpoint;
    const node = id => labState.networkNodes.find(n => n.id === id);
    const linkOk = ep.adapterEnabled && (ep.wifiConnected || ep.cableConnected);
    const ipOk = ep.ip && !ep.ip.startsWith('169.254') && ep.ip !== 'Media disconnected';
    const infraOk = node('switch').status === 'online' && node('router').status === 'online' && node('gateway').status === 'online';
    const gwOk = Boolean(ep.gateway) && ep.gateway === '10.20.4.1';
    return linkOk && ipOk && infraOk && gwOk;
  }

  function isDnsUp(labState) {
    const ep = labState.endpoint;
    const node = id => labState.networkNodes.find(n => n.id === id);
    return isNetworkUp(labState) && ep.dns === '10.20.1.10' && node('dns').status === 'online' && !ep.proxyEnabled;
  }

  function executeCommand(rawCmd, labState, scenario) {
    const input = String(rawCmd || '').trim();
    if (!input) return { output: '', clear: false };
    const lower = input.toLowerCase();
    labState.commandsRun.push(input);
    const ep = labState.endpoint;
    const emp = getEmployee(scenario.employeeId);
    const adUser = labState.adUsers.find(u => u.username === ep.username) || labState.adUsers[0];
    const node = id => labState.networkNodes.find(n => n.id === id);

    if (lower === 'cls' || lower === 'clear') return { output: '', clear: true };

    if (lower === 'help') {
      return {
        output: [
          'Meridian Corp IT Lab — Supported Windows CMD Utilities:',
          '  ipconfig [/all | /release | /renew | /flushdns]',
          '  ping <ip or hostname>      Test ICMP reachability',
          '  tracert <target>           Trace routing hops to target',
          '  nslookup <hostname>        Query DNS server resolution',
          '  hostname                   Display workstation hostname',
          '  whoami                     Display active domain identity',
          '  systeminfo                 Display OS, hardware, and uptime summary',
          '  net user <user> [/domain]  Inspect Active Directory account status',
          '  net use [drive: \\\\path]    View or map shared network drives',
          '  net start spooler          Start Windows Print Spooler service',
          '  net stop spooler           Stop Windows Print Spooler service',
          '  tasklist                   List active processes and CPU/Mem',
          '  taskkill /im <process>     Terminate a stuck or runaway process',
          '  sfc /scannow               Scan and repair protected system files',
          '  chkdsk                     Check and repair NTFS disk errors',
          '  gpupdate /force            Force Active Directory Group Policy refresh',
          '  dir                        List current directory contents',
          '  cls                        Clear terminal output',
        ].join('\n'),
      };
    }

    if (lower === 'hostname') {
      recordAction(labState, 'cmd:hostname');
      return { output: ep.hostname };
    }

    if (lower === 'whoami') {
      recordAction(labState, 'cmd:whoami');
      return { output: `meridiancorp\\${ep.username}` };
    }

    if (lower === 'dir') {
      return {
        output: ` Volume in drive C is Windows\n Directory of C:\\Users\\${ep.username}\n\n12/26/2026  08:40 AM    <DIR>          Desktop\n12/26/2026  08:40 AM    <DIR>          Documents\n12/26/2026  08:40 AM    <DIR>          Downloads\n12/25/2026  04:12 PM            14,820 Q4_Report.xlsx\n               1 File(s)         14,820 bytes`,
      };
    }

    if (lower === 'ipconfig') {
      recordAction(labState, 'cmd:ipconfig');
      if (!ep.adapterEnabled || (!ep.wifiConnected && !ep.cableConnected)) {
        return {
          output: `Windows IP Configuration\n\nAdapter ${ep.adapterName}:\n\n   Media State . . . . . . . . . . . : Media disconnected\n   Connection-specific DNS Suffix  . :`,
        };
      }
      return {
        output: `Windows IP Configuration\n\nAdapter ${ep.adapterName}:\n\n   Connection-specific DNS Suffix  . : ${ep.ip.startsWith('169.254') ? '' : 'meridiancorp.local'}\n   IPv4 Address. . . . . . . . . . . : ${ep.ip}\n   Subnet Mask . . . . . . . . . . . : ${ep.subnet}\n   Default Gateway . . . . . . . . . : ${ep.gateway || '(blank)'}`,
      };
    }

    if (lower === 'ipconfig /all') {
      recordAction(labState, 'cmd:ipconfig');
      return {
        output: [
          'Windows IP Configuration',
          '',
          `   Host Name . . . . . . . . . . . . : ${ep.hostname}`,
          '   Primary Dns Suffix  . . . . . . . : meridiancorp.local',
          '   Node Type . . . . . . . . . . . . : Hybrid',
          '   IP Routing Enabled. . . . . . . . : No',
          '',
          `Adapter ${ep.adapterName}:`,
          '',
          `   Media State . . . . . . . . . . . : ${ep.adapterEnabled && (ep.wifiConnected || ep.cableConnected) ? 'Connected' : 'Media disconnected'}`,
          `   DHCP Enabled. . . . . . . . . . . : ${ep.dhcpEnabled ? 'Yes' : 'No (Static)'}`,
          `   IPv4 Address. . . . . . . . . . . : ${ep.ip}`,
          `   Subnet Mask . . . . . . . . . . . : ${ep.subnet}`,
          `   Default Gateway . . . . . . . . . : ${ep.gateway || '(none)'}`,
          `   DHCP Server . . . . . . . . . . . : ${node('dhcp').status === 'online' ? '10.20.1.11' : 'Unreachable'}`,
          `   DNS Servers . . . . . . . . . . . : ${ep.dns || '(none)'}`,
          `   Proxy Enabled . . . . . . . . . . : ${ep.proxyEnabled ? 'Yes (' + ep.proxyServer + ')' : 'No'}`,
        ].join('\n'),
      };
    }

    if (lower === 'ipconfig /release') {
      recordAction(labState, 'cmd:release');
      ep.ip = '0.0.0.0';
      ep.gateway = '';
      return { output: `Windows IP Configuration\n\nAdapter ${ep.adapterName} IP address released.` };
    }

    if (lower === 'ipconfig /renew') {
      recordAction(labState, 'cmd:renew');
      if (!ep.adapterEnabled) return { output: 'An error occurred while renewing interface: Adapter is disabled.' };
      if (node('switch').status !== 'online') return { output: 'Unable to contact your DHCP server. Switch uplink is offline — request timed out.' };
      if (node('dhcp').status !== 'online') return { output: 'Unable to contact your DHCP server (10.20.1.11). Request has timed out.\nFallback assigned: 169.254.142.88 (APIPA).' };
      ep.ip = '10.20.4.118';
      ep.subnet = '255.255.255.0';
      ep.gateway = '10.20.4.1';
      ep.dns = '10.20.1.10';
      ep.dhcpEnabled = true;
      node('workstation').ip = ep.ip;
      node('workstation').status = 'online';
      node('workstation').details = 'Valid DHCP lease acquired from 10.20.1.11';
      return {
        output: `Windows IP Configuration\n\nAdapter ${ep.adapterName}:\n   IPv4 Address. . . . . . . . . . . : ${ep.ip}\n   Subnet Mask . . . . . . . . . . . : ${ep.subnet}\n   Default Gateway . . . . . . . . . : ${ep.gateway}\n   DNS Servers . . . . . . . . . . . : ${ep.dns}`,
      };
    }

    if (lower === 'ipconfig /flushdns') {
      recordAction(labState, 'cmd:flushdns');
      return { output: 'Windows IP Configuration\n\nSuccessfully flushed the DNS Resolver Cache.' };
    }

    if (lower.startsWith('ping ')) {
      recordAction(labState, 'cmd:ping');
      const target = input.slice(5).trim();
      const isIp = /^\d+\.\d+\.\d+\.\d+$/.test(target);
      if (target === '127.0.0.1' || target === 'localhost') {
        return { output: `Pinging ${target} with 32 bytes of data:\nReply from ${target}: bytes=32 time<1ms TTL=128\nReply from ${target}: bytes=32 time<1ms TTL=128\n\nPing statistics: Sent = 2, Received = 2, Lost = 0 (0% loss)` };
      }
      if (!ep.adapterEnabled || (!ep.wifiConnected && !ep.cableConnected)) {
        return { output: `Pinging ${target} with 32 bytes of data:\nPING: transmit failed. General failure.\n\nPing statistics: Sent = 4, Received = 0, Lost = 4 (100% loss)` };
      }
      if (!isNetworkUp(labState)) {
        return { output: `Pinging ${target} with 32 bytes of data:\nRequest timed out.\nRequest timed out.\nDestination host unreachable.\n\nPing statistics: Sent = 4, Received = 0, Lost = 4 (100% loss)` };
      }
      if (!isIp && target.includes('intranet') && ep.hostsCorrupted) {
        return { output: `Pinging ${target} [127.0.0.1] with 32 bytes of data:\nReply from 127.0.0.1: bytes=32 time<1ms TTL=128\n(Notice unexpected local loopback IP — inspect hosts file!)` };
      }
      if (!isIp && !isDnsUp(labState)) {
        return { output: `Ping request could not find host ${target}. Please check the name and try again.` };
      }
      const replyIp = isIp ? target : (target.includes('google') ? '142.250.190.78' : '10.20.1.25');
      return {
        output: `Pinging ${target} [${replyIp}] with 32 bytes of data:\nReply from ${replyIp}: bytes=32 time=11ms TTL=117\nReply from ${replyIp}: bytes=32 time=10ms TTL=117\nReply from ${replyIp}: bytes=32 time=12ms TTL=117\n\nPing statistics: Sent = 3, Received = 3, Lost = 0 (0% loss)`,
      };
    }

    if (lower.startsWith('tracert ')) {
      recordAction(labState, 'cmd:tracert');
      const target = input.slice(8).trim();
      if (!ep.adapterEnabled || node('switch').status !== 'online') {
        return { output: `Tracing route to ${target}\n  1     *        *        *     Request timed out (local link offline).` };
      }
      if (node('router').status !== 'online' || node('gateway').status !== 'online' || ep.gateway !== '10.20.4.1') {
        return {
          output: `Tracing route to ${target} over a maximum of 30 hops\n  1     1 ms     1 ms     1 ms  10.20.4.2 [Core Switch 4F]\n  2     *        *        *     Request timed out. (Gateway hop ${ep.gateway || 'missing'} unreachable!)\n  3     *        *        *     Request timed out.\n\nTrace complete — traffic dropping at default gateway.`,
        };
      }
      return {
        output: `Tracing route to ${target} over a maximum of 30 hops\n  1     1 ms     1 ms     1 ms  10.20.4.2 [Core Switch 4F]\n  2     2 ms     2 ms     2 ms  10.20.4.1 [Edge Router]\n  3     8 ms     9 ms     8 ms  203.0.113.1 [Internet Gateway]\n  4    12 ms    11 ms    12 ms  ${target}\n\nTrace complete.`,
      };
    }

    if (lower.startsWith('nslookup')) {
      recordAction(labState, 'cmd:nslookup');
      const target = input.slice(8).trim() || 'google.com';
      if (ep.hostsCorrupted && target.includes('intranet')) {
        return { output: `Server:  dc01.meridiancorp.local\nAddress:  10.20.1.10\n\nName:    ${target}\nAddress:  10.20.1.40\n\n[INFO] DNS returns 10.20.1.40, yet browser/ping may resolve 127.0.0.1 — check local hosts file!` };
      }
      if (ep.dns !== '10.20.1.10' || node('dns').status !== 'online') {
        return { output: `DNS request timed out.\n    timeout was 2 seconds.\nServer:  UnKnown\nAddress:  ${ep.dns || '(none)'}\n\n*** Request to UnKnown timed-out` };
      }
      return {
        output: `Server:  dc01.meridiancorp.local\nAddress:  10.20.1.10\n\nNon-authoritative answer:\nName:    ${target}\nAddress:  ${target.includes('meridiancorp') ? '10.20.1.40' : '142.250.190.78'}`,
      };
    }

    if (lower === 'systeminfo') {
      recordAction(labState, 'cmd:systeminfo');
      return {
        output: [
          `Host Name:                 ${ep.hostname}`,
          `OS Name:                   ${ep.osVersion}`,
          `Registered Owner:          ${emp.fullName}`,
          `Domain:                    meridiancorp.local`,
          `System Model:              Dell Latitude / OptiPlex Enterprise`,
          `CPU Utilization:           ${ep.cpuUsage}%`,
          `Memory Utilization:        ${ep.ramUsage}% (16 GB Total)`,
          `Disk I/O Utilization:      ${ep.diskUsage}%`,
          `Windows Update Status:     ${ep.windowsUpdateStatus}`,
          `Group Policy Sync:         ${ep.gpoOutOfSync ? 'STALE (Run gpupdate /force)' : 'Healthy'}`,
        ].join('\n'),
      };
    }

    if (lower.startsWith('net user')) {
      recordAction(labState, 'cmd:net user');
      const parts = input.split(/\s+/);
      const targetUser = (parts[2] || ep.username).toLowerCase();
      const u = labState.adUsers.find(x => x.username.toLowerCase() === targetUser);
      if (!u) return { output: `The user name could not be found: ${targetUser}` };
      return {
        output: [
          `User name                    ${u.username}`,
          `Full Name                    ${u.fullName}`,
          `Account active               ${u.enabled ? 'Yes' : 'No (Disabled)'}`,
          `Account locked               ${u.locked ? 'Yes (LOCKED OUT)' : 'No'}`,
          `Bad password count           ${u.badPasswordCount}`,
          `Password expired             ${u.passwordExpired ? 'Yes (Expired)' : 'No'}`,
          `Security Risk Flag           ${u.riskFlag.toUpperCase()}`,
          `Global Group memberships     ${u.groups.map(g => '*' + g).join(' ')}`,
          'The command completed successfully.',
        ].join('\n'),
      };
    }

    if (lower.startsWith('net use')) {
      recordAction(labState, 'cmd:net use');
      if (partsCount(input) >= 4 && input.includes('\\\\')) {
        ep.sharedDriveMapped = true;
        ep.sharedDriveError = null;
        recordAction(labState, 'cmd:net use map');
        return { output: `The command completed successfully.\nMapped ${ep.sharedDriveLetter} -> ${ep.sharedDrivePath} (Persistent)` };
      }
      if (!ep.sharedDriveMapped) {
        return { output: `New connections will be remembered.\n\nStatus       Local     Remote\n-----------------------------------------------------------\nDisconnected ${ep.sharedDriveLetter}        ${ep.sharedDrivePath}\n\nTip: Run  net use ${ep.sharedDriveLetter} ${ep.sharedDrivePath} /persistent:yes` };
      }
      return { output: `New connections will be remembered.\n\nStatus       Local     Remote\n-----------------------------------------------------------\nOK           ${ep.sharedDriveLetter}        ${ep.sharedDrivePath}\nThe command completed successfully.` };
    }

    if (lower === 'net start spooler') {
      recordAction(labState, 'cmd:net start spooler');
      ep.spoolerRunning = true;
      if (ep.printerJobs === 0 && ep.printerPort === ep.printerTargetPort) ep.printerStatus = 'Ready';
      else if (ep.printerJobs > 0) ep.printerStatus = 'Queue Jammed';
      return { output: 'The Print Spooler service was started successfully.' };
    }

    if (lower === 'net stop spooler') {
      ep.spoolerRunning = false;
      ep.printerStatus = 'Spooler Stopped';
      return { output: 'The Print Spooler service was stopped successfully.' };
    }

    if (lower === 'tasklist') {
      recordAction(labState, 'cmd:tasklist');
      const rows = [
        'Image Name                     PID Session Name        Mem Usage',
        '========================= ======== ================ ============',
        'explorer.exe                  4120 Console               142,200 K',
        'msedge.exe                    5844 Console               412,640 K',
        'Teams.exe                     6012 Console               388,120 K',
      ];
      if (ep.appSlowProcess) {
        rows.push(`${ep.appSlowProcess.padEnd(25)} 9428 Console             1,842,900 K  <-- HIGH / STUCK`);
      }
      return { output: rows.join('\n') };
    }

    if (lower.startsWith('taskkill')) {
      recordAction(labState, 'cmd:taskkill');
      if (ep.appSlowProcess && lower.includes(ep.appSlowProcess.toLowerCase().split('.')[0])) {
        const killed = ep.appSlowProcess;
        ep.appSlowProcess = null;
        ep.installerLocked = false;
        ep.cpuUsage = 22;
        ep.ramUsage = 48;
        ep.diskUsage = ep.diskErrors ? 45 : 14;
        return { output: `SUCCESS: The process "${killed}" with PID 9428 has been terminated.` };
      }
      return { output: 'ERROR: Process not matched. Run "tasklist" to inspect active process names.' };
    }

    if (lower === 'sfc /scannow') {
      recordAction(labState, 'cmd:sfc');
      if (ep.corruptSystemFiles) {
        ep.corruptSystemFiles = false;
        return { output: 'Beginning system scan...\nVerification 100% complete.\n\nWindows Resource Protection found corrupt files and successfully repaired them.\nDetails are included in CBS.log.' };
      }
      return { output: 'Beginning system scan...\nVerification 100% complete.\n\nWindows Resource Protection did not find any integrity violations.' };
    }

    if (lower === 'chkdsk') {
      recordAction(labState, 'cmd:chkdsk');
      if (ep.diskErrors) {
        ep.diskErrors = false;
        ep.diskUsage = ep.appSlowProcess ? 55 : 15;
        return { output: 'The type of the file system is NTFS.\nStage 1: Examining basic file system structure...\nRepaired 3 corrupted index entries and 2 orphaned file records.\n\nWindows has made corrections to the file system.\nNo further action is required.' };
      }
      return { output: 'The type of the file system is NTFS.\nWindows has scanned the file system and found no problems.' };
    }

    if (lower === 'gpupdate /force' || lower === 'gpupdate') {
      recordAction(labState, 'cmd:gpupdate');
      ep.gpoOutOfSync = false;
      return { output: 'Updating policy...\n\nComputer Policy update has completed successfully.\nUser Policy update has completed successfully.' };
    }

    labState.wrongAttempts += 1;
    return { output: `'${input.split(' ')[0]}' is not recognized as an internal or external command in this simulator.\nType HELP to see all supported commands.` };
  }

  function partsCount(s) { return s.trim().split(/\s+/).length; }

  function applyLabAction(labState, action, payload, scenario) {
    const ep = labState.endpoint;
    const node = id => labState.networkNodes.find(n => n.id === id);
    let message = '';

    switch (action) {
      case 'ad:inspect':
        recordAction(labState, `ad:inspect:${payload.username}`);
        return { message: `Inspecting ${payload.username}` };
      case 'ad:unlock': {
        const u = labState.adUsers.find(x => x.username === payload.username);
        if (!u) break;
        u.locked = false;
        u.badPasswordCount = 0;
        recordAction(labState, `ad:unlock:${u.username}`);
        message = `Unlocked Active Directory account for ${u.fullName}.`;
        break;
      }
      case 'ad:resetPassword': {
        const u = labState.adUsers.find(x => x.username === payload.username);
        if (!u) break;
        u.passwordExpired = false;
        u.badPasswordCount = 0;
        recordAction(labState, `ad:resetPassword:${u.username}`);
        message = `Password reset for ${u.fullName}. User must change password at next logon.`;
        break;
      }
      case 'ad:toggleEnable': {
        const u = labState.adUsers.find(x => x.username === payload.username);
        if (!u) break;
        u.enabled = !u.enabled;
        recordAction(labState, `${u.enabled ? 'ad:enable' : 'ad:disable'}:${u.username}`);
        message = `${u.fullName}'s AD account has been ${u.enabled ? 'enabled' : 'disabled'}.`;
        break;
      }
      case 'ad:addGroup': {
        const u = labState.adUsers.find(x => x.username === payload.username);
        if (!u) break;
        if (!u.groups.includes(payload.group)) u.groups.push(payload.group);
        recordAction(labState, `ad:addGroup:${payload.group}`);
        message = `Added ${u.fullName} to ${payload.group}.`;
        break;
      }
      case 'ad:removeGroup': {
        const u = labState.adUsers.find(x => x.username === payload.username);
        if (!u) break;
        u.groups = u.groups.filter(g => g !== payload.group);
        message = `Removed ${u.fullName} from ${payload.group}.`;
        break;
      }
      case 'win:section':
        recordAction(labState, `win:${payload.section}`);
        return { message: '' };
      case 'win:enableAdapter':
      case 'net:enableAdapter':
        ep.adapterEnabled = true;
        if (ep.hostname.startsWith('LAP')) ep.wifiConnected = true;
        else ep.cableConnected = true;
        ep.ip = '10.20.4.118';
        ep.gateway = '10.20.4.1';
        node('workstation').status = 'online';
        node('workstation').ip = ep.ip;
        node('workstation').details = 'Network adapter enabled and connected';
        recordAction(labState, action);
        message = `Enabled ${ep.adapterName}.`;
        break;
      case 'win:connectWifi':
        ep.adapterEnabled = true;
        ep.wifiConnected = true;
        ep.ip = '10.20.4.118';
        ep.gateway = '10.20.4.1';
        node('workstation').status = 'online';
        node('workstation').ip = ep.ip;
        node('workstation').details = 'Connected to Meridian-Corp Wi-Fi';
        recordAction(labState, 'win:connectWifi');
        message = 'Connected to Meridian-Corp wireless network.';
        break;
      case 'win:fixDns':
      case 'net:fixDns':
        ep.dns = '10.20.1.10';
        node('dns').status = 'online';
        node('dns').details = 'meridiancorp.local zone responding (4 ms)';
        recordAction(labState, action);
        message = 'Updated DNS Server to 10.20.1.10 and restored DNS service.';
        break;
      case 'net:fixDhcp':
        node('dhcp').status = 'online';
        node('dhcp').details = 'DHCP service restarted — Scope 10.20.4.0/24 active';
        recordAction(labState, 'net:fixDhcp');
        message = 'Restarted DHCP Server service (10.20.1.11).';
        break;
      case 'net:fixSwitch':
        node('switch').status = 'online';
        node('switch').details = '1 Gbps full duplex — uplink restored';
        recordAction(labState, 'net:fixSwitch');
        message = 'Restored Floor 4 Core Switch uplink.';
        break;
      case 'net:fixCable':
      case 'win:fixCable':
        ep.cableConnected = true;
        node('switch').status = 'online';
        node('switch').details = 'Port Gi1/0/14 stable — 0 CRC errors';
        node('workstation').status = 'online';
        node('workstation').details = 'Patch cable replaced — 1 Gbps link steady';
        recordAction(labState, action);
        message = 'Replaced faulty Ethernet patch cable and stabilized switch port.';
        break;
      case 'net:fixGateway':
        ep.gateway = '10.20.4.1';
        node('router').status = 'online';
        node('router').details = 'Default gateway routing table restored';
        node('gateway').status = 'online';
        node('gateway').details = 'Dual-WAN fiber uplink active (12 ms)';
        recordAction(labState, 'net:fixGateway');
        message = 'Restored Edge Router & Internet Gateway routes.';
        break;
      case 'win:disableProxy':
        ep.proxyEnabled = false;
        recordAction(labState, 'win:disableProxy');
        message = 'Disabled stale manual proxy configuration.';
        break;
      case 'win:repairHosts':
        ep.hostsCorrupted = false;
        recordAction(labState, 'win:repairHosts');
        message = 'Reset local Windows hosts file to default entries.';
        break;
      case 'win:connectVpn': {
        const u = labState.adUsers.find(x => x.username === ep.username);
        if (u && !u.groups.includes('VPN-Users')) {
          labState.wrongAttempts += 1;
          return { message: 'VPN connection failed at 80%: User lacks VPN-Users AD group authorization.', error: true };
        }
        ep.vpnConnected = true;
        ep.vpnIssue = false;
        recordAction(labState, 'win:connectVpn');
        message = 'Connected successfully to Meridian Corp VPN.';
        break;
      }
      case 'win:clearQueue':
        ep.printerJobs = 0;
        if (ep.spoolerRunning && ep.printerPort === ep.printerTargetPort) ep.printerStatus = 'Ready';
        recordAction(labState, 'win:clearQueue');
        message = 'Cleared all stuck print jobs from the queue.';
        break;
      case 'win:restartSpooler':
        ep.spoolerRunning = true;
        ep.printerStatus = ep.printerJobs > 0 ? 'Queue Jammed' : (ep.printerPort === ep.printerTargetPort ? 'Ready' : 'Offline');
        recordAction(labState, 'win:restartSpooler');
        message = 'Restarted Windows Print Spooler service.';
        break;
      case 'win:fixPrinterPort':
        ep.printerPort = ep.printerTargetPort;
        ep.printerStatus = ep.spoolerRunning ? 'Ready' : 'Spooler Stopped';
        recordAction(labState, 'win:fixPrinterPort');
        message = `Updated TCP/IP printer port to ${ep.printerTargetPort}.`;
        break;
      case 'win:fixDisplay':
        ep.displayInput = ep.displayExpectedInput;
        ep.displayConnected = true;
        recordAction(labState, 'win:fixDisplay');
        message = `Switched monitor input source to ${ep.displayExpectedInput}. Signal restored.`;
        break;
      case 'win:enableMic':
        ep.micPermission = true;
        if (labState.m365Users[ep.username]) labState.m365Users[ep.username].teamsAudioStatus = 'OK';
        recordAction(labState, 'win:enableMic');
        message = 'Enabled Windows Microphone privacy access for desktop apps.';
        break;
      case 'win:disableStartup':
        ep.startupAppsHigh = false;
        ep.cpuUsage = Math.min(ep.cpuUsage, 24);
        ep.ramUsage = Math.min(ep.ramUsage, 46);
        if (ep.appSlowProcess === 'CreativeUpdater.exe') ep.appSlowProcess = null;
        recordAction(labState, 'win:disableStartup');
        message = 'Disabled unnecessary startup applications. CPU & RAM normalized.';
        break;
      case 'win:fixUpdate':
        if (ep.corruptSystemFiles) {
          labState.wrongAttempts += 1;
          return { message: 'Update retry failed (0x80070005). Repair protected system files via `sfc /scannow` in Command Prompt first!', error: true };
        }
        ep.windowsUpdateStatus = 'Up to date';
        recordAction(labState, 'win:fixUpdate');
        message = 'Windows Update components reset and security patches installed.';
        break;
      case 'win:clearInstaller':
        ep.installerLocked = false;
        if (ep.appSlowProcess === 'msiexec.exe') ep.appSlowProcess = null;
        recordAction(labState, 'win:clearInstaller');
        message = 'Terminated hung msiexec.exe process. Installer lock released.';
        break;
      case 'm365:inspect':
        recordAction(labState, 'm365:inspect');
        return { message: '' };
      case 'm365:assignLicense': {
        const m = labState.m365Users[payload.username];
        if (!m) break;
        if (!m.licenses.includes('Microsoft 365 E3')) m.licenses.push('Microsoft 365 E3');
        m.outlookConnected = true;
        recordAction(labState, 'm365:assignLicense');
        message = `Assigned Microsoft 365 E3 license to ${m.displayName}.`;
        break;
      }
      case 'm365:repairMailbox': {
        const m = labState.m365Users[payload.username];
        if (!m) break;
        m.mailboxLimitGb = 100;
        m.mailboxStatus = 'Healthy';
        recordAction(labState, 'm365:repairMailbox');
        message = `Expanded mailbox quota (100 GB) and repaired Exchange sync for ${m.displayName}.`;
        break;
      }
      case 'm365:reconnectOutlook': {
        const m = labState.m365Users[payload.username];
        if (!m) break;
        m.outlookConnected = true;
        if (m.mailboxStatus === 'Sync Error') m.mailboxStatus = 'Healthy';
        recordAction(labState, 'm365:reconnectOutlook');
        message = `Rebuilt and reconnected Outlook desktop profile for ${m.displayName}.`;
        break;
      }
      case 'm365:fixTeams': {
        const m = labState.m365Users[payload.username];
        if (!m) break;
        m.teamsAudioStatus = 'OK';
        ep.micPermission = true;
        recordAction(labState, 'm365:fixTeams');
        message = `Reset Microsoft Teams audio stack and enabled microphone access.`;
        break;
      }
      case 'm365:blockSignIn': {
        const m = labState.m365Users[payload.username];
        if (!m) break;
        m.signInBlocked = true;
        recordAction(labState, 'm365:blockSignIn');
        message = `Blocked sign-in and revoked all active refresh tokens for ${m.displayName}.`;
        break;
      }
      case 'm365:clearOneDrive': {
        const m = labState.m365Users[payload.username];
        if (!m) break;
        recordAction(labState, 'm365:clearOneDrive');
        message = `Verified OneDrive sync cache for ${m.displayName}.`;
        break;
      }
      case 'net:inspect':
        recordAction(labState, 'net:inspect');
        return { message: '' };
      case 'remote:connect':
        ep.remoteSessionActive = true;
        recordAction(labState, 'remote:connect');
        message = `Connected remote desktop session to ${ep.hostname}.`;
        break;
    }

    labState.scenarioResolvedInLab = checkScenarioResolved(labState, scenario);
    return { message };
  }

  function checkScenarioResolved(labState, scenario) {
    const ep = labState.endpoint;
    const emp = getEmployee(scenario.employeeId);
    const u = labState.adUsers.find(x => x.username === emp.username);
    const m = labState.m365Users[emp.username];
    const node = id => labState.networkNodes.find(n => n.id === id);

    switch (scenario.id) {
      case 'scn-01': return !u.passwordExpired && labState.actionsPerformed.includes(`ad:resetPassword:${u.username}`);
      case 'scn-02': return !u.locked;
      case 'scn-03': return ep.adapterEnabled && ep.wifiConnected && isNetworkUp(labState);
      case 'scn-04': return ep.spoolerRunning && ep.printerJobs === 0 && ep.printerStatus === 'Ready';
      case 'scn-05': return m.outlookConnected && m.mailboxStatus === 'Healthy';
      case 'scn-06': return !ep.startupAppsHigh && ep.cpuUsage < 50;
      case 'scn-07': return ep.sharedDriveMapped;
      case 'scn-08': return ep.displayConnected && ep.displayInput === ep.displayExpectedInput;
      case 'scn-09': return ep.micPermission && m.teamsAudioStatus === 'OK';
      case 'scn-10': return !ep.proxyEnabled;
      case 'scn-11': return isDnsUp(labState) && labState.actionsPerformed.includes('cmd:flushdns');
      case 'scn-12': return node('dhcp').status === 'online' && !ep.ip.startsWith('169.254') && ep.ip !== '0.0.0.0';
      case 'scn-13': return m.mailboxStatus === 'Healthy' && m.outlookConnected && m.mailboxLimitGb > m.mailboxUsedGb;
      case 'scn-14': return m.licenses.length > 0;
      case 'scn-15': return !ep.corruptSystemFiles && ep.windowsUpdateStatus === 'Up to date';
      case 'scn-16': return !ep.gpoOutOfSync && ep.sharedDriveMapped;
      case 'scn-17': return u.groups.includes('VPN-Users') && ep.vpnConnected;
      case 'scn-18': return !ep.installerLocked && ep.appSlowProcess !== 'msiexec.exe';
      case 'scn-19': return ep.printerPort === ep.printerTargetPort && ep.printerStatus === 'Ready';
      case 'scn-20': return ep.cableConnected && node('switch').status === 'online';
      case 'scn-21': return isNetworkUp(labState) && node('gateway').status === 'online';
      case 'scn-22': return (!u.enabled || labState.actionsPerformed.includes(`ad:resetPassword:${u.username}`)) && m.signInBlocked;
      case 'scn-23': return !ep.hostsCorrupted && !ep.gpoOutOfSync;
      case 'scn-24': return !ep.diskErrors && !ep.appSlowProcess && !ep.startupAppsHigh;
      case 'scn-25': return node('switch').status === 'online' && node('dhcp').status === 'online' && node('dns').status === 'online' && !ep.ip.startsWith('169.254');
      default: return false;
    }
  }

  function generateEmployeeReply(ticket, techMessage, scenario) {
    const msg = techMessage.toLowerCase();
    const lab = ticket.labState;
    const resolved = checkScenarioResolved(lab, scenario);
    const polite = /(hi|hello|please|thank|happy to|sorry|appreciate|glad)/.test(msg);
    const diagnostic = /(error|when|restart|reboot|other|anyone|cable|phone|password|screen|message|changed|vpn|owa|webmail|wifi)/.test(msg);

    if (resolved) {
      return {
        body: `Oh awesome — I just tested it and everything is working normally again! Thank you so much for your help${polite ? ' and quick communication' : ''}!`,
        qualityScore: polite ? 96 : 82,
      };
    }

    if (scenario.id === 'scn-02' && /phone|mobile|device|password|tablet|changed/.test(msg)) {
      return { body: 'Yes! I actually changed my password on Friday and forgot to update it in the Mail app on my iPhone. Could that be locking me out?', qualityScore: 98 };
    }
    if (scenario.id === 'scn-22' && /mfa|wire|email|suspicious|stop|reset/.test(msg)) {
      return { body: 'Yes, I clicked Deny on all 6 MFA prompts. I definitely did NOT send that wire-transfer email. Please lock down my account and loop in Security right away!', qualityScore: 98 };
    }
    if (scenario.id === 'scn-08' && /input|button|hdmi|displayport|cable/.test(msg)) {
      return { body: 'Oh! The little screen on the monitor literally says "No Signal — HDMI-2". The cable looks plugged into the port labeled DP.', qualityScore: 95 };
    }
    if (scenario.id === 'scn-05' && /web|owa|phone|browser/.test(msg)) {
      return { body: 'Yes, Outlook on the web and my phone email both work completely fine — only the desktop Outlook app refuses to open.', qualityScore: 94 };
    }
    if (diagnostic) {
      return {
        body: `Good question — ${scenario.symptoms[0]}. It started right after ${scenario.id === 'scn-25' ? 'the lights flickered briefly on Floor 4' : 'I tried opening it this morning'}. Let me know what you need me to check next!`,
        qualityScore: polite ? 90 : 80,
      };
    }
    return {
      body: `Thanks for checking in! I’m still seeing the issue right now (${scenario.symptoms[0]}). Are you able to take a look at my workstation or account?`,
      qualityScore: polite ? 76 : 62,
    };
  }

  function evaluateTicketResolution(ticket, scenario, options) {
    const lab = ticket.labState;
    const { rootCauseSelected, resolutionNotes, elapsedSeconds = 180, escalated = false } = options;
    const resolvedInLab = checkScenarioResolved(lab, scenario);
    const rootCauseCorrect = rootCauseSelected === scenario.correctRootCause;
    const escalationAppropriate = scenario.requiresEscalation ? escalated : !escalated;

    let completedSteps = 0;
    const strengths = [];
    const missed = [];

    scenario.steps.forEach(step => {
      const done = (step.completedBy || []).some(tag => {
        if (tag === 'chat:sent') return ticket.messages.some(m => m.sender === 'technician');
        if (tag === 'ticket:escalated') return escalated || ticket.status === 'Escalated';
        return lab.actionsPerformed.includes(tag);
      });
      if (done) {
        completedSteps++;
        strengths.push(step.label);
      } else {
        missed.push(step.label);
      }
    });

    const stepScore = scenario.steps.length ? (completedSteps / scenario.steps.length) * 40 : 40;
    const fixScore = resolvedInLab ? 25 : 0;
    const rcScore = rootCauseCorrect ? 15 : 0;
    const docsLen = (resolutionNotes || '').trim().length;
    const docsScore = docsLen >= 80 ? 100 : docsLen >= 40 ? 78 : docsLen >= 15 ? 55 : 25;
    const techMsgs = ticket.messages.filter(m => m.sender === 'technician');
    const commsScore = techMsgs.length
      ? Math.round(techMsgs.reduce((acc, m) => acc + (m.qualityScore || 80), 0) / techMsgs.length)
      : 50;
    const escScore = escalationAppropriate ? 5 : 0;
    const penalty = Math.min(18, lab.wrongAttempts * 3 + lab.hintsUsed * 2);

    const raw = stepScore + fixScore + rcScore + (docsScore * 0.1) + (commsScore * 0.05) + escScore - penalty;
    const score = Math.max(10, Math.min(100, Math.round(raw)));
    const modeMultiplier = ticket.trainingMode === 'exam' ? 1.5 : ticket.trainingMode === 'challenge' ? 1.3 : ticket.trainingMode === 'practice' ? 1.15 : 1.0;
    const xpAwarded = Math.round(scenario.xpReward * (score / 100) * modeMultiplier);

    if (rootCauseCorrect) strengths.push('Correctly identified the hidden root cause');
    else missed.push(`Root cause identification (actual: ${scenario.correctRootCause})`);

    if (!resolvedInLab) missed.push('Underlying system issue was not fully resolved in the Virtual IT Lab');
    if (scenario.requiresEscalation && !escalated) missed.push('Security incident should have been escalated to SecOps');
    if (!scenario.requiresEscalation && escalated) missed.push('Issue could be resolved at L1/L2 without escalating');
    if (docsScore < 70) missed.push('Write more detailed resolution notes (include cause, steps, and verification)');

    return {
      score,
      xpAwarded,
      correctSteps: completedSteps,
      totalSteps: scenario.steps.length,
      wrongAttempts: lab.wrongAttempts,
      unnecessaryActions: lab.unnecessaryActions,
      elapsedSeconds,
      docsScore,
      commsScore,
      rootCauseCorrect,
      escalationAppropriate,
      resolvedInLab,
      badgesEarned: [],
      strengths,
      missed,
      proTip: scenario.proTip,
      explanation: scenario.explanation,
    };
  }

  const API = {
    getEmployee,
    getScenario,
    buildInitialLabState,
    executeCommand,
    applyLabAction,
    checkScenarioResolved,
    generateEmployeeReply,
    evaluateTicketResolution,
    isNetworkUp,
    isDnsUp,
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.ITLabEngine = API;
})(typeof window !== 'undefined' ? window : globalThis);
