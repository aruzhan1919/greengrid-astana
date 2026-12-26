# Jasyl Qala · Reactive data processing and advanced client-side routing

## 1. Changes since Assignment 2

Assignment 2 measured the cost of rendering a large registry and deferred the chart module. Assignment 3 keeps the virtualized grid and extends lazy loading to page components. It replaces the role switch with a demo login, moves registry filters into the URL and adds city profiles. The original branch remains available for the performance experiment.

## 2. Routing architecture

```mermaid
flowchart TD
  R[BrowserRouter] --> L["/login · public"]
  R --> G{Signed in?}
  G -->|No, remember target| L
  L -->|Valid login, resume target| G
  G -->|Yes| A[AppLayout · city, navigation, sign out]
  A --> D["/ · Dashboard"]
  A --> T["/grid"]
  T --> I[Index · Registry]
  T --> C[":cellId · Cell details"]
  A --> M{Can manage scenarios?}
  M -->|Yes| S["/scenarios"]
  M -->|No| F[403 · Access denied]
  A --> B{Can edit settings?}
  B -->|Yes| W["/settings"]
  B -->|No| F
  A --> X["* · 404"]
```

[AppRouter](../src/app/router/AppRouter.tsx) nests protected routes under a shared layout. React Router renders the matching child through Outlet. React.lazy imports the requested page component on demand. Suspense provides a loading message while the module arrives. The registry separately indicates whether the API request is in progress, completed or failed.

A link such as `/grid?city=almaty&search=2322` selects AL-2322. Opening the row produces `/grid/cell-1126?city=almaty&search=2322`. The parameter identifies the cell within the chosen city. The return link preserves the complete query. A city change starts a fresh grid and clears the previous selection. Saved scenarios and weights remain separate under city-specific session keys.

## 3. Permission specification

| Action | Signed out | Regular user | Manager | Administrator |
|---|---|---|---|---|
| Open protected link | Login | Check role | Check role | Check role |
| Read summary, registry, details and charts | No | Yes | Yes | Yes |
| Switch city and filter | No | Yes | Yes | Yes |
| View and create scenarios | No | No | Yes | Yes |
| Delete scenarios | No | No | No | Yes |
| Change priority weights | No | No | No | Yes |

[Access rules](../src/shared/config/access.ts) control the visible menu and [route guard](../src/app/router/RequireRole.tsx). Entering a restricted URL manually renders an access-denied screen. The 403 label on this screen is a UI message. The [mock scenario API](../src/mocks/handlers/scenarios.ts) also returns an HTTP 403 response for forbidden actions. Both layers run in the browser. A production API would need to authenticate each session and enforce its own permissions independently of client state.

## 4. Request lifecycle and race conditions

The [registry](../src/features/city-grid/ui/GridTableContainer.tsx) observes validated URL filters. A change triggers [fetchCells](../src/features/city-grid/model/filtersSlice.ts) through Redux Toolkit. Pending clears the previous result, fulfilled provides rows and rejected displays an error with a retry action. In mock mode a deliberate failure returns HTTP 503 after three seconds. Retry requests the same filters without the failure flag.

If a slow search completes after a newer search, the older response could overwrite the current result. Cleanup aborts the obsolete request through the signal passed to fetch. The reducer additionally compares request IDs before accepting either completion. Cancelled requests do not display an error. A 350 ms pause batches typed characters. A short cancellable timer coalesces rapid changes and React development effect replays. Returning to the list issues a fresh request. Other features retain RTK Query caching and scenario mutations invalidate the scenario list.

## 5. Checks and limitations

[Node tests](../tests/assignment3.test.mjs) cover credentials, the permission matrix, URL parsing, city identifiers and weight validation. The [Chrome test](../tests/browser.mjs) exercises login restoration, a failed sign-in, direct route denial, API denial, filtering, detail navigation, retry, scenario creation, city isolation, administrative edits and logout.

A city profile controls the grid origin, district examples, code prefix and deterministic seed. The model scores greening priority. Building density serves as an approximate indicator of exposure. The application checks planting area and budget for manually composed scenarios. Selecting the optimal allocation under these constraints and calibrating its dust reduction remain research tasks.
