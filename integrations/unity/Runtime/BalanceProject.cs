using System;
using UnityEngine;

namespace BalanceKit {
    [Serializable]
    public class Currency {
        public string name;
        public double rate, initial;
    }

    [Serializable]
    public class Drop {
        public string name, currency;
        public double value, weight;
    }

    [Serializable]
    public class Building {
        public string name;
        public double cost, growth, income;
        public int cap;
    }

    [Serializable]
    public class Stage {
        public int limit;
        public Building[] buildings;
        public string id, type, currency, next, fail;
        public double cost, multiplier, duration, cap, efficiency, appeal;
        public double health, power, enemyHealth, enemyPower, critical, interval, reward;
        public double growth;
        public double @base;
        public int levels, pulls, pity;
        public Drop[] items;
        public double[] thresholds, costs;

        public string Route(bool success = true) {
            return (success ? next : fail) ?? "";
        }

        public double Cost(int level = 1) {
            if (type == "progression") return costs[level - 1];
            if (type != "choice" && type != "upgrade" && type != "prestige")
                throw new InvalidOperationException("Stage has no cost");
            return cost;
        }

        public Drop Draw(double uniform, int misses = 0) {
            if (type != "loot") throw new InvalidOperationException("Expected loot");
            if (!(uniform >= 0 && uniform < 1) || misses < 0)
                throw new ArgumentOutOfRangeException("uniform or misses");
            if (pity > 0 && misses >= pity - 1) return items[items.Length - 1];
            for (int i = 0; i < thresholds.Length; i++)
                if (uniform < thresholds[i]) return items[i];
            return items[items.Length - 1];
        }
    }

    [Serializable]
    public class ScenarioData {
        public string format, title, start;
        public Currency[] currencies;
        public Stage[] nodes;

        public Stage Get(string id) {
            foreach (var row in nodes) if (row.id == id) return row;
            throw new ArgumentException("Unknown stage " + id);
        }

        public static ScenarioData Parse(string json) {
            var data = JsonUtility.FromJson<ScenarioData>(json);
            if (data == null || data.format != "balancekit/v1" || data.nodes == null ||
                data.currencies == null || String.IsNullOrEmpty(data.start))
                throw new FormatException("Expected BalanceKit v1");
            data.Get(data.start);
            var seen = new System.Collections.Generic.HashSet<string>();
            foreach (var row in data.nodes) {
                if (String.IsNullOrEmpty(row.id) || !seen.Add(row.id)) throw new FormatException("Invalid stage ID");
                if (!String.IsNullOrEmpty(row.next)) data.Get(row.next);
                if (!String.IsNullOrEmpty(row.fail)) data.Get(row.fail);
            }
            return data;
        }
    }

    public sealed class BalanceProject : ScriptableObject {
        public ScenarioData data;
    }
}
