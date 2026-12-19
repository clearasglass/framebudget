# Framebudget

Open `index.html` in a browser. Choose a target FPS and enter the duration of each GPU pass in milliseconds. The example values are editable. Everything runs offline.

At **60 FPS** the budget is **16.67 ms** (`1000 / FPS`). The example passes sum to **14.50 ms**, leaving **2.17 ms**. Set the target to **120 FPS** and those same passes exceed the budget by **6.17 ms**.

The chart scales to the larger of the time used and the budget. The black line marks the budget. The reported GPU rate is `1000 / total ms`, undefined when every pass is zero.

Use non-overlapping durations from one frame. Overlapping passes or inclusive profiler totals can double-count work. Actual frame rate also depends on CPU time, synchronization and display limits.

Run `node --test` in this folder to check the calculations. No packages are needed.
