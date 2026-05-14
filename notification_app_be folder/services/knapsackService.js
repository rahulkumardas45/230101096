const optimizeTasks = (tasks, maxHours) => {
  const n = tasks.length;

  const dp = Array(n + 1)
    .fill()
    .map(() => Array(maxHours + 1).fill(0));

  for (let i = 1; i <= n; i++) {
    const task = tasks[i - 1];

    for (let w = 0; w <= maxHours; w++) {
      if (task.hours <= w) {
        dp[i][w] = Math.max(
          task.priority + dp[i - 1][w - task.hours],
          dp[i - 1][w]
        );
      } else {
        dp[i][w] = dp[i - 1][w];
      }
    }
  }

  return dp[n][maxHours];
};

module.exports = optimizeTasks;