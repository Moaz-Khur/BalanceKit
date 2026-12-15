-- Runtime ModuleScript. Read a server-owned StringValue containing the JSON export.
local BalanceKit = {}
BalanceKit.__index = BalanceKit

function BalanceKit.fromData(data)
    assert(type(data) == "table" and data.format == "balancekit/v1", "Expected BalanceKit v1")
    local nodes = {}
    for _, row in ipairs(data.nodes) do
        assert(type(row.id) == "string" and not nodes[row.id], "Invalid stage ID")
        nodes[row.id] = row
    end
    assert(nodes[data.start], "Unknown start node")
    for _, row in ipairs(data.nodes) do
        assert(not row.next or nodes[row.next], "Broken next link")
        assert(not row.fail or nodes[row.fail], "Broken alternate link")
    end
    return setmetatable({nodes = nodes, title = data.title, start = data.start, currencies = data.currencies}, BalanceKit)
end

function BalanceKit.fromJSON(text)
    return BalanceKit.fromData(game:GetService("HttpService"):JSONDecode(text))
end

function BalanceKit:route(id, success)
    if success == false then return self.nodes[id].fail end
    return self.nodes[id].next
end

function BalanceKit:cost(id, level)
    local row = self.nodes[id]
    if row.costs then return assert(row.costs[level or 1], "Invalid level") end
    return assert(row.cost, "Stage has no cost")
end

function BalanceKit:draw(id, uniform, misses)
    local row = self.nodes[id]
    misses = misses or 0
    assert(uniform >= 0 and uniform < 1 and misses >= 0, "Invalid draw")
    if row.pity > 0 and misses + 1 >= row.pity then return row.items[#row.items] end
    for i, limit in ipairs(row.thresholds) do
        if uniform < limit then return row.items[i] end
    end
    return row.items[#row.items]
end

return BalanceKit
