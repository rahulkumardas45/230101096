const optimizeTasks = require("../services/knapsackService");

const optimizeSchedule = async (req, res) => {
  const tasks = [
    {
      id: 1,
      hours: 2,
      priority: 40,
    },
    {
      id: 2,
      hours: 3,
      priority: 50,
    },
    {
      id: 3,
      hours: 4,
      priority: 100,
    },
  ];

  const maxHours = 5;

  const result = optimizeTasks(tasks, maxHours);

  res.status(200).json({
    success: true,
    optimizedImpact: result,
  });
};

module.exports = {
  optimizeSchedule,
};