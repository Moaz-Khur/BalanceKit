using System.IO;
using UnityEngine;
using UnityEditor.AssetImporters;

namespace BalanceKit {
    [ScriptedImporter(1, "balancekit")]
    public sealed class BalanceImporter : ScriptedImporter {
        public override void OnImportAsset(AssetImportContext ctx) {
            var data = ScenarioData.Parse(File.ReadAllText(ctx.assetPath));
            var asset = ScriptableObject.CreateInstance<BalanceProject>();
            asset.data = data;
            ctx.AddObjectToAsset("project", asset);
            ctx.SetMainObject(asset);
        }
    }
}
