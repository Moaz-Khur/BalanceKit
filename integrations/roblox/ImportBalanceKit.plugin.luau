-- Install as a local Studio plugin. Import only your own exported data.
local studio = game:GetService("StudioService")
local http = game:GetService("HttpService")
local history = game:GetService("ChangeHistoryService")
local storage = game:GetService("ServerStorage")
local toolbar = plugin:CreateToolbar("BalanceKit")
local button = toolbar:CreateButton("Import BalanceKit", "Import a BalanceKit project as a new server data object", "", "Import")

local function import()
    local file = studio:PromptImportFileAsync({"balancekit", "json"})
    if not file then return end
    local text = file:GetBinaryContents()
    assert(#text <= 1024 * 1024, "Expected at most 1 MiB")
    local data = http:JSONDecode(text)
    assert(type(data) == "table" and data.format == "balancekit/v1" and type(data.nodes) == "table", "Choose an engine export from BalanceKit")
    local recording = history:TryBeginRecording("Import BalanceKit project")
    if not recording then return end
    local ok, issue = pcall(function()
        local index = 1
        local name = "BalanceProject"
        while storage:FindFirstChild(name) do
            index += 1
            name = "BalanceProject" .. index
        end
        local value = Instance.new("StringValue")
        value.Name = name
        value.Value = text
        value.Parent = storage
        print("BalanceKit added ServerStorage." .. name)
    end)
    history:FinishRecording(recording, if ok then Enum.FinishRecordingOperation.Commit else Enum.FinishRecordingOperation.Cancel)
    if not ok then warn(issue) end
end
button.Click:Connect(function()
    local ok, issue = pcall(import)
    if not ok then warn(issue) end
end)
