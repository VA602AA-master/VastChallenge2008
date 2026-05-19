# CHANGELOG

## Mini Challenge 4. Hospital

This section summarizes the development progress made on the `mc4-hospital` branch on 2026-05-19. The work focused on building an interactive hospital movement analysis page in Vue and D3.

### Overall progress

The branch shows a clear step-by-step implementation process. It started with a basic page scaffold, then added the hospital data files, followed by the visual building map, trajectory view, and distance chart. After the main views were in place, the later commits focused on interaction, linking selections across views, and code cleanup.

### Main changes

- A first version of the Mini Challenge 4 page was created in [src/components/Mc4.vue](/Users/sax/github/vc2008Vite/src/components/Mc4.vue).
- Hospital-related input files were added under [public/data](/Users/sax/github/vc2008Vite/public/data), including the building map, RFID assignments, and pathway data.
- D3.js was integrated into the project to support custom visualizations, and the building map renderer was added in [src/assets/js/BuildingBitmap.js](/Users/sax/github/vc2008Vite/src/assets/js/BuildingBitmap.js).
- The interface was extended to read and display the list of people being tracked in the hospital scenario.
- The building map view was refined by adjusting cell sizes and SVG layout so the spatial view became easier to read.
- A first trajectory visualization was implemented in [src/assets/js/TrajectoryViewer.js](/Users/sax/github/vc2008Vite/src/assets/js/TrajectoryViewer.js) to show how people move through the hospital.
- Brushing was added to the map so users can select people directly from the spatial view.
- A line chart was introduced in [src/assets/js/DistanceLineChart.js](/Users/sax/github/vc2008Vite/src/assets/js/DistanceLineChart.js) to show distance-related changes over time.
- Time brushing was added so users can focus on a selected time interval, and an event-dispatch system was introduced to coordinate D3 components with the Vue page.
- Time selection was later moved more clearly into Vue logic, improving how trajectory updates are controlled.
- Selection propagation was improved so actions in one view update the person list and the trajectory view consistently.
- The final commit on the branch cleaned up the code and applied linting-related fixes.

### Development story

From a software engineering perspective, this branch demonstrates an incremental workflow:

- first building the page structure,
- then loading the challenge data,
- then adding separate visual modules,
- and finally connecting those modules into one coordinated interactive dashboard.

This is good progress for a university-level visualization project because the implementation does not stop at drawing charts. It also addresses interaction design, view coordination, and usability improvements, which are important parts of a complete visual analytics solution.

### Commit progression

- `6c4e555`: initial scaffold of the page
- `49f2470`: imported challenge data files
- `fb1888e`: added D3 integration and building bitmap support
- `248b321`: displayed the list of persons
- `f8c4662`: refined cell size and SVG presentation
- `3ef6e77`: added the first trajectory visualization
- `3006484`: added brushing on the map for person selection
- `0a254e5`: introduced the distance line chart
- `40cccc7`: added time brushing and D3/Vue event dispatching
- `dd533f0`: moved time selection handling further into Vue
- `0364524`: added trajectory-selection dispatching and fixed bugs
- `92334a3`: propagated selections across list and trajectories
- `711b1bd`: applied linting and code cleanup