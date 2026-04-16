// Task model
class Task {
    constructor(name, start, end, priority) {
        this.name = name;
        this.start = start;   // number (e.g., timestamp or hour)
        this.end = end;
        this.priority = priority; // "High" | "Medium" | "Low"
    }
}

class TaskScheduler {
    constructor() {
        this.tasks = [];
    }

    addTask(name, start, end, priority) {
        this.tasks.push(new Task(name, start, end, priority));
    }

    // 1. Sort by start time
    sortByStartTime() {
        this.tasks.sort((a, b) => a.start - b.start);
        return this.tasks;
    }

    // 2. Group by priority (hash map)
    groupByPriority() {
        const map = new Map();

        for (let task of this.tasks) {
            if (!map.has(task.priority)) {
                map.set(task.priority, []);
            }
            map.get(task.priority).push(task);
        }

        return map;
    }

    // 3. Detect overlapping tasks
    findOverlaps() {
        const overlaps = [];

        // Step 1: sort tasks
        const sorted = [...this.tasks].sort((a, b) => a.start - b.start);

        // Step 2: compare adjacent intervals
        for (let i = 0; i < sorted.length - 1; i++) {
            const current = sorted[i];
            const next = sorted[i + 1];

            if (current.end > next.start) {
                overlaps.push([current, next]);
            }
        }

        return overlaps;
    }

    // 4. Estimate memory usage (approximation)
    estimateMemory() {
        const bytesPerTask =
            50 + // object overhead estimate
            20 + // name string
            8 +  // start
            8 +  // end
            10;  // priority
        return this.tasks.length * bytesPerTask; // bytes
    }
}


// ===== TEST =====

const scheduler = new TaskScheduler();

scheduler.addTask("Task A", 1, 4, "High");
scheduler.addTask("Task B", 3, 5, "Medium");
scheduler.addTask("Task C", 6, 8, "Low");
scheduler.addTask("Task D", 2, 7, "High");

console.log("Sorted Tasks:");
console.log(scheduler.sortByStartTime());

console.log("\nGrouped by Priority:");
const grouped = scheduler.groupByPriority();
for (let [priority, tasks] of grouped) {
    console.log(priority, "=>", tasks.map(t => t.name));
}

console.log("\nOverlapping Tasks:");
const overlaps = scheduler.findOverlaps();
overlaps.forEach(([t1, t2]) => {
    console.log(`${t1.name} overlaps with ${t2.name}`);
});

console.log("\nEstimated Memory (bytes):");
console.log(scheduler.estimateMemory());



/*
===== COMPLEXITY ANALYSIS =====

1. Sorting (sortByStartTime)
Time: O(n log n)
Space: O(1) (in-place sort, ignoring engine specifics)

2. Grouping (groupByPriority)
Time: O(n)
Space: O(n)

3. Overlap detection (findOverlaps)
Sorting: O(n log n)
Scan: O(n)
Total: O(n log n)
Space: O(n) (copy + result)

Optimized approach:
- Sorting once and reusing result avoids repeated O(n log n)

4. Memory estimation
Time: O(1)
Space: O(1)

===== KEY OPTIMIZATION =====
Avoid re-sorting multiple times:
- Store sorted tasks once if operations are frequent
*/