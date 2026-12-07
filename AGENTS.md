# Unboxed · Competition playbook

**Speed matters. Build the smallest demo that earns the most points in the time available.** Scope the work to what the judges can see, try, or verify. Make the judged path work reliably and keep the rest of the product out of scope. Follow the organizers’ rules on AI, assets, and prepared material.

## Priorities by round

- **Recall & Recreate** — Match the reference at the judged viewport first. Get the layout, typography, imagery, spacing, and visible states right. Reproduce motion where it improves fidelity.
- **Debug the Chaos** — Focus on failures that block or visibly break the judged flows. Verify the same action before and after the fix. Keep changes small so they land quickly.
- **Feature Frenzy** — Build one complete, demo-sized interaction for each required feature. Show the action and its result in a few clicks. Use a standout transition where it makes the result easier to see.

## Visual polish

- Establish one visual direction early. Prioritize the first screen, clear typography, consistent spacing, and a strong focal point.
- Where the brief allows, spend the motion budget on one memorable moment. Keep routine feedback quick, honor reduced motion, and check the result in the running app.
- Save roughly the final fifth of each round for integration and demo rehearsal, adjusting to the actual time limit. Check the judged viewport and rehearse the main flow from a fresh load.

## Parallel workflow

- Vishal assigns the work. The planner creates a short GitHub issue for each independent slice with an owner, file boundaries, and a quick verification step.
- Give 6.2 Sol the visual baseline, signature interaction, and final UI pass when available. Give Antigravity bounded components, states, and fixes. Vishal’s worker owns a separate slice from the integrator.
- Use one branch per slice and separate worktrees for concurrent agents on the same machine. Coordinate edits to shared files with their owner.
- Each worker verifies its change, commits, pushes, and opens a PR with a short note on what passed. The integrator merges working slices early, checks the combined build, and brings scoring or scope decisions to Vishal.
