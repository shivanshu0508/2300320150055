const axios = require('axios');
const { knapsack } = require('../utils/knapsack');
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzaGl2YW5zaHVkdWJleTIwMDVAZ21haWwuY29tIiwiZXhwIjoxNzgwOTkyNDM5LCJpYXQiOjE3ODA5OTE1MzksImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJiN2NjMmM1Yi01YmEyLTQ4N2MtOGMzZC04ZGE0ZjI4ZjAyNzQiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJzaGl2YW5zaHUgZHViZXkiLCJzdWIiOiIxNTcyMjg4Ny1kOWUyLTRmZDUtOWNjZi04ZWI2OTlmNjJkMGMifSwiZW1haWwiOiJzaGl2YW5zaHVkdWJleTIwMDVAZ21haWwuY29tIiwibmFtZSI6InNoaXZhbnNodSBkdWJleSIsInJvbGxObyI6IjIzMDAzMjAxNTAwNTUiLCJhY2Nlc3NDb2RlIjoiY1h1cWh0IiwiY2xpZW50SUQiOiIxNTcyMjg4Ny1kOWUyLTRmZDUtOWNjZi04ZWI2OTlmNjJkMGMiLCJjbGllbnRTZWNyZXQiOiJtemFWWUVISnVnQUtUUVFrIn0.8YSNwq2I-egcIIG_EGYlfgNhzCGnf4V904o113NwXeE" ;

async function getOptimalTasks() {
    try {
        const depotsResponse = await axios.get(
            'http://4.224.186.213/evaluation-service/depots',
            {
                headers: {
                    Authorization: `Bearer ${TOKEN}`
                }
            }
        );
        const vehiclesResponse = await axios.get(
            'http://4.224.186.213/evaluation-service/vehicles',
            {
                headers: {
                    Authorization: `Bearer ${TOKEN}`
                }
            }
        );

       
        const hours = depotsResponse.data.depots[0].MechanicHours;

    
        const vehicles = vehiclesResponse.data.vehicles;

      
        const result = knapsack(vehicles, hours);

        return result;

    } catch (error) {
        console.error(
            error.response?.data || error.message
        );
    }
}

module.exports = { getOptimalTasks };