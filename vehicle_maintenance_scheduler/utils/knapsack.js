function knapsack(vehicles, hours) {

    let n = vehicles.length;

    let dp = Array.from(
        { length: n + 1 },
        () => Array(hours + 1).fill(0)
    );

    for (let i = 1; i <= n; i++) {

        let duration = vehicles[i - 1].Duration;
        let impact = vehicles[i - 1].Impact;

        for (let h = 0; h <= hours; h++) {

            if (duration <= h) {

                dp[i][h] = Math.max(
                    impact + dp[i - 1][h - duration],
                    dp[i - 1][h]
                );

            } else {

                dp[i][h] = dp[i - 1][h];

            }
        }
    }

    return {
        maximumImpact: dp[n][hours]
    };
}

module.exports = { knapsack };