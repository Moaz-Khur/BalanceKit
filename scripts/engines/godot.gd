extends SceneTree

func _initialize() -> void:
	var harbor = BalanceKit.from_file("res://harbor.balancekit")
	var summit = BalanceKit.from_file("res://summit.balancekit")
	if harbor == null or summit == null:
		quit(1)
		return
	var checks = [
		harbor.route("reef") == "cache",
		harbor.route("reef", false) == "ferry",
		harbor.draw("cache", 0.75).name == "Pearl",
		harbor.draw("cache", 0.2, 4).name == "Opal",
		harbor.cost("ferry") == 1150,
		summit.cost("training", 3) == 36,
		summit.route("fork", false) == "trail",
		BalanceKit.from_text("{}") == null
	]
	print("Godot adapter assertions ", checks)
	quit(1 if checks.has(false) else 0)
