// Test doubles for compiling the runtime and exercising the import path without the Unity editor.
using System;
using System.Web.Script.Serialization;
using BalanceKit;
namespace UnityEngine {
    public class ScriptableObject { public static T CreateInstance<T>() where T:new(){ return new T(); } }
    public static class JsonUtility {
        public static T FromJson<T>(string data){ return new JavaScriptSerializer().Deserialize<T>(data); }
    }
}
namespace UnityEditor.AssetImporters {
    public class ScriptedImporterAttribute : Attribute { public ScriptedImporterAttribute(int v,string ext){} }
    public abstract class ScriptedImporter { public abstract void OnImportAsset(AssetImportContext ctx); }
    public class AssetImportContext {
        public string assetPath;
        public BalanceProject project;
        public void AddObjectToAsset(string key, BalanceProject asset){project=asset;}
        public void SetMainObject(BalanceProject asset){if(asset!=project)throw new Exception();}
    }
}
class Probe {
    static ScenarioData Load(string file) {
        var ctx=new UnityEditor.AssetImporters.AssetImportContext{assetPath=file};
        new BalanceImporter().OnImportAsset(ctx);
        return ctx.project.data;
    }
    static void Check(bool value){if(!value)throw new Exception("Adapter check failed");}
    static void Main(){
        var yard=Load("foundry.balancekit").Get("yard");
        Check(yard.limit==30 && yard.buildings[1].income==12 && yard.buildings[0].name=="Miner");
        var harbor=Load("harbor.balancekit");
        var summit=Load("summit.balancekit");
        Check(harbor.Get("reef").Route()=="cache");
        Check(harbor.Get("reef").Route(false)=="ferry");
        Check(harbor.Get("cache").Draw(0.75).name=="Pearl");
        Check(harbor.Get("cache").Draw(0.2,4).name=="Opal");
        Check(harbor.Get("ferry").Cost()==1150);
        Check(summit.Get("training").Cost(3)==36);
        Check(summit.Get("fork").Route(false)=="trail");
        Console.WriteLine("C# import harness passed");
    }
}
