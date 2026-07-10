# Next art pipeline

## User-requested direction
- Do **not** remove background on sheet-level sources anymore.
- Use sheet-level generation only for **consistency work**:
  - mannequin/base-body sheets
  - turnaround consistency
  - clothing layer sheets
- Apply background removal only to the **final individual upscaled sprites**.

## Proposed pipeline
1. **Mannequin sheets** per character and per view family
   - Use expression sheet + turnaround sheet as identity references.
   - Generate a neutral featureless base body / mannequin with no clothing details and no explicit anatomy.
   - Prefer a plain form-fitting neutral base suit if needed for stability.
2. **Clothing layers**
   - Generate clothing-only overlays aligned to the mannequin views.
   - Front / side / back / 3q views must match mannequin exactly.
   - For Lyra side/right-facing garment, explicitly require the front dress panel to remain visually in front.
3. **Composite**
   - Combine mannequin + clothing layers with `tools/composite_over.py`.
4. **Final individual sprites**
   - Once final sprites are approved, use AI mask or white/black triangulation only on those final individual renders.

## Background-removal rule from now on
- Preferred method for final individual sprites:
  - AI mask + `tools/apply_mask.py`
  - or white/black triangulation + `tools/triangulate_matte.py`
- Avoid dirty chromakey and semantic remover for the important final outputs.

## Key prompt constraints to reuse
- EXACTLY ONE character only.
- Preserve identity, proportions, scale, and alignment.
- Vertical 9:16 for fullbody individuals.
- For masks: black background, white subject silhouette only.
- For triangulation plates:
  - white plate: only background becomes pure white
  - black plate: only background becomes pure black

## Lyra side clothing note
Prompt should include:
- "Ensure the front dress panel remains visibly in front in side view."
- "Do not place the dress panel behind the body silhouette."

## Useful scripts
- `tools/apply_mask.py`
- `tools/triangulate_matte.py`
- `tools/composite_over.py`
