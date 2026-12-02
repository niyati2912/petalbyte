import assert from 'assert';
import { storageAdapter } from '../server/config/storageAdapter.js';
import {
  COMPANIONS,
  COMPANION_SCALE_MIN,
  COMPANION_SCALE_MAX,
  clampCompanionScale,
} from '../src/utils/companionData.js';

console.log('🌸 [Purrfect Test Suite] Starting unit and persistence tests...\n');

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  ✓ ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ✗ ${name}`);
    console.error(`    ${err.message}`);
    failed++;
  }
}

// 1. Storage Adapter Initialization
test('Storage adapter loads initial state with default tasks and notes', () => {
  const data = storageAdapter.getData();
  assert(Array.isArray(data.tasks), 'Tasks should be an array');
  assert(Array.isArray(data.stickyNotes), 'Sticky notes should be an array');
  assert(data.companion, 'Companion should be defined');
  assert.strictEqual(typeof data.progress.xp, 'number', 'Progress XP should be a number');
});

// 2. Task Management
test('Add and update a new task with category & priority', () => {
  const testTask = {
    id: 'test-task-' + Date.now(),
    title: 'Test DSA Graph BFS Problem',
    category: 'DSA',
    priority: 'High',
    dueTime: '20:00',
    deadline: 'Today at 8:00 PM',
    completed: false,
    createdAt: new Date().toISOString(),
  };

  const added = storageAdapter.addTask(testTask);
  assert.strictEqual(added.id, testTask.id);

  // Update task completion
  const initialXP = storageAdapter.getProgress().xp;
  const updated = storageAdapter.updateTask(testTask.id, { completed: true });
  assert.strictEqual(updated.completed, true);
  assert(storageAdapter.getProgress().xp >= initialXP + 50, 'XP should increase by 50 upon task completion');

  // Clean up
  storageAdapter.deleteTask(testTask.id);
});

// 3. Sticky Notes Persistence
test('Add, pin and delete sticky note', () => {
  const testNote = {
    id: 'test-note-' + Date.now(),
    content: '🌸 Remember to water the lavender!',
    color: 'lavender',
    pinned: true,
  };

  const added = storageAdapter.addStickyNote(testNote);
  assert.strictEqual(added.content, testNote.content);
  assert.strictEqual(added.pinned, true);

  const updated = storageAdapter.updateStickyNote(testNote.id, { content: 'Updated content' });
  assert.strictEqual(updated.content, 'Updated content');

  storageAdapter.deleteStickyNote(testNote.id);
  const found = storageAdapter.getStickyNotes().find(n => n.id === testNote.id);
  assert.strictEqual(found, undefined, 'Deleted note should no longer exist');
});

// 4. Long-Term Goals
test('Add long-term goal with milestones', () => {
  const testGoal = {
    id: 'test-goal-' + Date.now(),
    title: 'Master Operating Systems',
    category: 'Operating Systems',
    targetDate: '2027-01-01',
    progress: 50,
    checkpoints: [
      { id: 'cp-1', title: 'Process Scheduling', done: true },
      { id: 'cp-2', title: 'Virtual Memory & Page Tables', done: false },
    ],
  };

  const added = storageAdapter.addGoal(testGoal);
  assert.strictEqual(added.title, testGoal.title);
  assert.strictEqual(added.checkpoints.length, 2);

  storageAdapter.deleteGoal(testGoal.id);
});

// 5. Four Locked Animals Verification
test('Exactly four locked animal companions exist with authentic metadata', () => {
  const keys = Object.keys(COMPANIONS);
  assert.strictEqual(keys.length, 4, 'Must have exactly 4 companions');
  assert(keys.includes('cat1'), 'cat1 must exist');
  assert(keys.includes('bananacat'), 'bananacat must exist');
  assert(keys.includes('capybara'), 'capybara must exist');
  assert(keys.includes('duck'), 'duck with knife must exist');

  // Verify duck has knife/enforcement quotes
  const duckQuotes = COMPANIONS.duck.quotes.urgent;
  assert(duckQuotes.some(q => q.includes('KNIFE') || q.includes('knife')), 'Duck must have authentic knife enforcer dialogue');
});

// 6. Study Session Logging
test('Logging study hours updates progress & XP correctly', () => {
  const beforeHours = storageAdapter.getProgress().studyHoursToday || 0;
  const beforeXP = storageAdapter.getProgress().xp || 0;

  storageAdapter.addStudyTime(1.0, 'DSA');

  const afterProg = storageAdapter.getProgress();
  assert.strictEqual(afterProg.studyHoursToday, beforeHours + 1.0);
  assert(afterProg.xp >= beforeXP + 30, 'Study session must award proportional XP');
});

// 7. Companion Resize & Scale Clamping Persistence
test('Companion scale clamps to valid range and persists in storage', () => {
  assert.strictEqual(clampCompanionScale(0.1), COMPANION_SCALE_MIN);
  assert.strictEqual(clampCompanionScale(5.0), COMPANION_SCALE_MAX);
  assert.strictEqual(clampCompanionScale('invalid'), 1);
  assert.strictEqual(clampCompanionScale(1.4), 1.4);

  const previousScale = storageAdapter.getCompanion().scale ?? 1;
  const enlarged = storageAdapter.updateCompanion({ scale: 1.65 });
  assert.strictEqual(enlarged.scale, 1.65);

  const clampedHigh = storageAdapter.updateCompanion({ scale: 4.5 });
  assert.strictEqual(clampedHigh.scale, COMPANION_SCALE_MAX);

  const clampedLow = storageAdapter.updateCompanion({ scale: 0.2 });
  assert.strictEqual(clampedLow.scale, COMPANION_SCALE_MIN);

  // Restore original scale
  storageAdapter.updateCompanion({ scale: previousScale });
});

console.log(`\n========================================`);
console.log(`Test Results: ${passed} Passed, ${failed} Failed`);
console.log(`========================================\n`);

if (failed > 0) {
  process.exit(1);
}
