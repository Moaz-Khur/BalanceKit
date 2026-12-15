# BalanceKit interface

The editor is a working simulation bench. Start with a reproducible failure. Selecting a node should show both its parameters and the measured consequence of those parameters. Connect the diagram, test table and inspector through one selection.

## Layout

The header switches between Scenario editor and Crystal Quarry. Keep file actions at project scope, graph edits on the canvas toolbar, and Run scenario at the top right. The checks area stays beside the inspector and below the graph. On a narrow viewport the inspector follows the results. Let the graph and data tables scroll independently.

Use compact controls with visible focus and text labels for primary actions. Keep monospace for editable numbers, precise results and technical IDs. Use the system UI typeface for names and controls. Prefer 13–14 px controls and 12 px metadata with a 4 px spacing rhythm. Do not add promotional panels or a row of summary cards to the app.

## Visual semantics

The stylesheet defines both palettes in custom properties. Neutral paper or graphite surfaces carry the interface. Cobalt marks current selection and primary actions. A dotted grid provides a reference for node placement. Main routes are solid, alternate routes dashed. Node icons distinguish actions. A failed test uses both a written status and an icon.

Use accurate units, nearest-rank percentiles and explicit missing values. The inspector graph uses 36 equal-width bins over observed time. A dashed rule marks the first upper P90 bound where one exists. Tests compare unrounded values. Changing simulation inputs invalidates old results until the next run.

## Maintenance

Review the default failing scenario, the repaired project, a defeat trace and both themes at phone and laptop widths. Keep equivalent controls on the single-file build. The application must not need remote fonts, icon resources or a third-party analytics script.

Design review references include [Impeccable](https://github.com/pbakaus/impeccable) and [Unslop by Damir Sokolovsky](https://github.com/heydamir/unslop). The project implements its own interface and SVG glyphs.
