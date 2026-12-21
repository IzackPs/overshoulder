import assert from 'node:assert/strict';
import { test } from 'node:test';
import { validNodeIp } from '../node-ip.js';

test('NODE_IP aceita IPv4, IPv6 ou os dois separados por vírgula', () => {
  for (const ok of ['192.168.0.10', '2001:db8::445', 'fd00::1', '203.0.113.5,2001:db8::445', '2001:db8::445, 203.0.113.5'])
    assert.equal(validNodeIp(ok), true, ok);
});

test('NODE_IP recusa nomes, dois IPs da mesma família e listas maiores', () => {
  for (const bad of ['', 'live.example.com', '999.1.1.1', '2001:db8:::1', '1.2.3.4,5.6.7.8', 'fd00::1,fd00::2', '1.2.3.4,fd00::1,5.6.7.8', '1.2.3.4,', '[fd00::1]'])
    assert.equal(validNodeIp(bad), false, bad);
  assert.equal(validNodeIp(undefined), false);
});
