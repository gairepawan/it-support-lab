import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const data = require('../engine/data.js');
const engine = require('../engine/core.js');

console.log(`Testing ${data.SCENARIOS.length} IT Support Lab scenarios...`);
assert.equal(data.SCENARIOS.length, 25, 'Expected exactly 25 scenarios');

// Ensure all 25 scenarios start unresolved
for (const scn of data.SCENARIOS) {
  const lab = engine.buildInitialLabState(scn.id);
  assert.equal(engine.checkScenarioResolved(lab, scn), false, `Scenario ${scn.id} should start unresolved`);
  assert.ok(scn.rootCauseOptions.includes(scn.correctRootCause), `Scenario ${scn.id} missing correct root cause option`);
}

// Test Scenario 2: Account Lockout
{
  const scn = engine.getScenario('scn-02');
  const lab = engine.buildInitialLabState('scn-02');
  const before = engine.executeCommand('net user erostova /domain', lab, scn).output;
  assert.match(before, /LOCKED OUT/);
  engine.applyLabAction(lab, 'ad:unlock', { username: 'erostova' }, scn);
  const after = engine.executeCommand('net user erostova /domain', lab, scn).output;
  assert.match(after, /Account active\s+Yes/);
  assert.doesNotMatch(after, /LOCKED OUT/);
  assert.equal(engine.checkScenarioResolved(lab, scn), true);
}

// Test Scenario 11: DNS Resolution Failure
{
  const scn = engine.getScenario('scn-11');
  const lab = engine.buildInitialLabState('scn-11');
  assert.match(engine.executeCommand('ping 8.8.8.8', lab, scn).output, /0% loss/);
  assert.match(engine.executeCommand('ping google.com', lab, scn).output, /could not find host/);
  assert.match(engine.executeCommand('nslookup google.com', lab, scn).output, /timed-out/);
  engine.applyLabAction(lab, 'net:fixDns', {}, scn);
  assert.match(engine.executeCommand('ping google.com', lab, scn).output, /0% loss/);
  assert.equal(engine.checkScenarioResolved(lab, scn), false, 'Should require ipconfig /flushdns');
  engine.executeCommand('ipconfig /flushdns', lab, scn);
  assert.equal(engine.checkScenarioResolved(lab, scn), true);
}

// Test Scenario 12: DHCP APIPA
{
  const scn = engine.getScenario('scn-12');
  const lab = engine.buildInitialLabState('scn-12');
  assert.match(engine.executeCommand('ipconfig /all', lab, scn).output, /169\.254\.142\.88/);
  assert.match(engine.executeCommand('ipconfig /renew', lab, scn).output, /timed out/);
  engine.applyLabAction(lab, 'net:fixDhcp', {}, scn);
  const renew = engine.executeCommand('ipconfig /renew', lab, scn).output;
  assert.match(renew, /10\.20\.4\.118/);
  assert.equal(engine.checkScenarioResolved(lab, scn), true);
}

// Test Scenario 22: Compromised Account + Escalation
{
  const scn = engine.getScenario('scn-22');
  const lab = engine.buildInitialLabState('scn-22');
  engine.applyLabAction(lab, 'ad:toggleEnable', { username: 'cmiller' }, scn);
  engine.applyLabAction(lab, 'm365:blockSignIn', { username: 'cmiller' }, scn);
  assert.equal(engine.checkScenarioResolved(lab, scn), true);
  const ticket = { labState: lab, trainingMode: 'practice', messages: [{ sender: 'technician', qualityScore: 95 }] };
  const evalGood = engine.evaluateTicketResolution(ticket, scn, {
    rootCauseSelected: scn.correctRootCause,
    resolutionNotes: 'Disabled compromised AD account cmiller, revoked M365 sign-in sessions, confirmed anomalous MFA prompts with VP, escalated to SecOps.',
    elapsedSeconds: 240,
    escalated: true,
  });
  assert.ok(evalGood.score >= 90, `Expected high score, got ${evalGood.score}`);
}

// Test Scenario 25: Multi-user outage
{
  const scn = engine.getScenario('scn-25');
  const lab = engine.buildInitialLabState('scn-25');
  engine.applyLabAction(lab, 'net:fixSwitch', {}, scn);
  engine.applyLabAction(lab, 'net:fixDhcp', {}, scn);
  engine.applyLabAction(lab, 'net:fixDns', {}, scn);
  engine.executeCommand('ipconfig /renew', lab, scn);
  assert.equal(engine.checkScenarioResolved(lab, scn), true);
}

console.log('ALL TESTS PASSED!');
