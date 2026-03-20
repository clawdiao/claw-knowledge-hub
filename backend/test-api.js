#!/usr/bin/env node
// Claw Knowledge Hub — API Test
import fetch from 'node-fetch';

const BASE = process.env.BASE_URL || 'http://localhost:3002/api';

async function testAPI() {
  const tests = [
    { name: 'Health', method: 'GET', path: '/health' },
    { name: 'Categories', method: 'GET', path: '/categories' },
    { name: 'Dashboard Stats', method: 'GET', path: '/dashboard/stats' },
    { name: 'Resources (limit 5)', method: 'GET', path: '/resources?limit=5' },
    { name: 'Search (test)', method: 'GET', path: '/search?q=programming' },
    { name: 'Badges', method: 'GET', path: '/badges' }
  ];

  console.log('🧪 Testing Claw Knowledge Hub API\n');

  for (const test of tests) {
    try {
      const res = await fetch(`${BASE}${test.path}`);
      const json = await res.json();
      const status = res.ok ? '✅' : '❌';
      console.log(`${status} ${test.name} (${test.method} ${test.path}) — ${res.status}`);
      if (!res.ok) {
        console.log(`   Error: ${JSON.stringify(json).substring(0, 100)}`);
      }
    } catch (err) {
      console.log(`❌ ${test.name} — Connection error: ${err.message}`);
    }
  }

  console.log('\n🔍 Sample request body for POST /api/progress:');
  console.log(JSON.stringify({
    resource_id: 'example-resource-uuid',
    user_id: 'default-user',
    status: 'completed',
    time_spent_minutes: 45,
    notes: 'Estudado com atenção.'
  }, null, 2));
}

testAPI().then(() => process.exit(0));
