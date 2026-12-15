-- Fake only the Studio host for a dry run. The unmodified plugin is concatenated below.
local execute, created, recorded
local services = {
    StudioService = {PromptImportFileAsync=function() return {GetBinaryContents=function() return "test" end} end},
    HttpService = {JSONDecode=function() return require("./harbor") end},
    ChangeHistoryService = {TryBeginRecording=function() return "recording" end, FinishRecording=function(_,_,r) recorded=r end},
    ServerStorage = {FindFirstChild=function(_,name) return name=="BalanceProject" end}
}
local Enum = {FinishRecordingOperation={Commit="ok",Cancel="cancel"}}
local Instance = {new=function(t) assert(t=="StringValue");created={};return created end}
local plugin = {CreateToolbar=function()return {CreateButton=function()return {Click={Connect=function(_,f)execute=f end}}end}end}
local game = {GetService=function(_,name)return services[name]end}
local warn = error
-- INSERT_PLUGIN
execute()
assert(recorded=="ok")
assert(created.Parent==services.ServerStorage and created.Name=="BalanceProject2")
assert(created.Value=="test")
print("Studio host simulation passed")
