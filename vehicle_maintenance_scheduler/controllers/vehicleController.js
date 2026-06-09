const { getOptimalTasks } = require('../services/vehicleService');

async function optimizeTasks(req, res) {

    const result = await getOptimalTasks();

    res.status(200).json(result);
}

module.exports = { optimizeTasks };