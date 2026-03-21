function coloringGraph(conflicts) {
    const colors = {};
    const adj = {};
    const countries = new Set();

    for (let i = 0; i < conflicts.length; i++) {
        countries.add(conflicts[i].country1);
        countries.add(conflicts[i].country2);
    }
    for (const country of countries)
        adj[country] = [];

    for (let i = 0; i < conflicts.length; i++) {
        const country1 = conflicts[i].country1;
        const country2 = conflicts[i].country2;
        adj[country1].push(country2);
        adj[country2].push(country1);
    }

    for (const country of countries) {
        const usedColor = new Set();
        for (let i = 0; i < adj[country].length; i++) {
            if (colors[adj[country][i]] != null)
                usedColor.add(colors[adj[country][i]]);
        }

        let pos = Math.floor(Math.random() * COLORS.length);
        let check = false;
        for (let i = pos; i < COLORS.length; i++) {
            if (!usedColor.has(i)) {
                colors[country] = i;
                check = true;
                break;
            }
        }
        if (!check) {
            for (let i = pos - 1; i >= 0; i--) {
                if (!usedColor.has(i)) {
                    colors[country] = i;
                    check = true;
                    break;
                }
            }
        }
    }
    return colors;
}