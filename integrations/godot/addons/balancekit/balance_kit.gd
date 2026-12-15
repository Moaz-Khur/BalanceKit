class_name BalanceKit
extends RefCounted
## Runtime loader for exported .balancekit resources. Use from a trusted project.

var title: String
var start: String
var currencies: Array
var nodes: Dictionary = {}

static func from_text(text: String) -> BalanceKit:
	var data = JSON.parse_string(text)
	if typeof(data) != TYPE_DICTIONARY or data.get("format") != "balancekit/v1":
		return null
	if typeof(data.get("nodes")) != TYPE_ARRAY or typeof(data.get("currencies")) != TYPE_ARRAY:
		return null
	if typeof(data.get("title")) != TYPE_STRING or typeof(data.get("start")) != TYPE_STRING:
		return null
	var resource := BalanceKit.new()
	resource.title = data.title
	resource.start = data.start
	resource.currencies = data.currencies
	for row in data.nodes:
		if typeof(row) != TYPE_DICTIONARY or typeof(row.get("id")) != TYPE_STRING or resource.nodes.has(row.id):
			return null
		resource.nodes[row.id] = row
	if not resource.nodes.has(resource.start):
		return null
	for row in resource.nodes.values():
		for key in ["next", "fail"]:
			if row.has(key) and not resource.nodes.has(row[key]):
				return null
	return resource

static func from_file(path: String) -> BalanceKit:
	if not FileAccess.file_exists(path):
		return null
	return from_text(FileAccess.get_file_as_string(path))

func route(id: String, success: bool = true) -> String:
	return nodes[id].get("next" if success else "fail", "")

func cost(id: String, level: int = 1) -> float:
	var row: Dictionary = nodes[id]
	if row.has("costs"):
		assert(level >= 1 and level <= row.costs.size())
		return row.costs[level - 1]
	return row.cost

func draw(id: String, uniform: float, misses: int = 0) -> Dictionary:
	var row: Dictionary = nodes[id]
	assert(uniform >= 0.0 and uniform < 1.0 and misses >= 0)
	if row.pity > 0 and misses + 1 >= row.pity:
		return row.items.back()
	for i in range(row.items.size()):
		if uniform < row.thresholds[i]:
			return row.items[i]
	return row.items.back()
