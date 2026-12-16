# Описание структуры проекта

## Слои

| Слой | Папка | Что содержит | Кому разрешено импортировать |
| --- | --- | --- | --- |
| `app` | `src/app` | Композиционный корень: store, провайдеры, маршрутизация, layout, авторизация | всё остальное |
| `pages` | `src/pages` | Страницы-композиции: собирают контейнеры фич, своей логики не имеют | features, entities, shared |
| `features` | `src/features` | Независимые функциональные модули | entities, shared |
| `entities` | `src/entities` | Доменные типы и чистая бизнес-логика | shared |
| `shared` | `src/shared` | Инфраструктура без доменных знаний | — |
| `mocks` | `src/mocks` | MSW-обработчики и генераторы данных | entities, shared |

Зависимости направлены строго вниз. Циклических зависимостей между фичами нет
по построению: каждая фича экспортирует только публичный `index.ts`, а правило
`no-restricted-imports` в ESLint блокирует импорт её внутренностей.

## Дерево каталогов

```
src/
├── app/                           # композиционный корень
│   ├── App.tsx
│   ├── layout/AppLayout.tsx       # шапка, навигация, переключатель роли
│   ├── model/
│   │   ├── authSlice.ts           # текущая роль пользователя
│   │   ├── hooks.ts               # типизированные useAppDispatch/useAppSelector
│   │   └── store.ts               # configureStore: сборка всех редьюсеров
│   ├── providers/
│   │   ├── AppConfigProvider.tsx  # Context-граница для конфигурации (DI)
│   │   └── AppProviders.tsx       # Redux · AppConfig · Router
│   └── router/
│       ├── AppRouter.tsx          # описание маршрутов
│       └── RequireRole.tsx        # guard по ролям
│
├── pages/                         # страницы = композиция контейнеров
│   ├── DashboardPage.tsx
│   ├── GridPage.tsx
│   ├── CellPage.tsx
│   ├── ScenariosPage.tsx
│   ├── SettingsPage.tsx
│   └── NotFoundPage.tsx
│
├── features/
│   ├── city-grid/                 # реестр ячеек и индекс приоритета
│   │   ├── api/cityGridApi.ts     # доступ к данным (injectEndpoints)
│   │   ├── model/filtersSlice.ts  # состояние фильтров
│   │   ├── ui/
│   │   │   ├── GridFiltersContainer.tsx   # Container: store + API
│   │   │   ├── GridFiltersView.tsx        # Presenter: только разметка
│   │   │   ├── GridTableContainer.tsx
│   │   │   ├── GridTableView.tsx
│   │   │   ├── CellDetailsContainer.tsx
│   │   │   └── CitySummaryContainer.tsx
│   │   └── index.ts               # публичный API фичи
│   │
│   ├── air-quality/               # динамика концентраций
│   │   ├── api/airQualityApi.ts
│   │   ├── model/viewSlice.ts     # выбранный загрязнитель и период
│   │   ├── ui/
│   │   │   ├── AirQualityPanelContainer.tsx
│   │   │   └── MeasurementsChartView.tsx
│   │   └── index.ts
│   │
│   └── green-scenarios/           # сценарии озеленения
│       ├── api/scenariosApi.ts    # запросы и мутации
│       ├── model/draftSlice.ts    # черновик сценария
│       ├── ui/
│       │   ├── ScenarioFormContainer.tsx
│       │   ├── ScenarioListContainer.tsx
│       │   └── ScenarioListView.tsx
│       └── index.ts
│
├── entities/                      # доменная модель
│   ├── cell/
│   │   ├── model/types.ts         # GridCell, фильтры, разбивка индекса
│   │   ├── model/selectionSlice.ts# разделяемый выбор ячейки
│   │   ├── lib/priority.ts        # calcPriority — чистая функция
│   │   └── index.ts
│   ├── measurement/
│   │   ├── model/types.ts
│   │   ├── lib/stats.ts           # calcStats — средние, максимумы, превышения
│   │   └── index.ts
│   └── scenario/
│       ├── model/types.ts
│       ├── lib/effect.ts          # calcScenarioEffect, PLANTING_SPECS
│       └── index.ts
│
├── shared/                        # инфраструктура
│   ├── api/baseApi.ts             # единый RTK Query API
│   ├── config/env.ts              # appConfig — единственное чтение import.meta.env
│   ├── config/constants.ts        # город, загрязнители, нормативы, веса
│   ├── lib/format.ts              # форматирование чисел, денег, дат
│   ├── lib/hooks/useDebouncedValue.ts
│   ├── lib/hooks/useLocalStorage.ts
│   ├── types/index.ts
│   └── ui/index.tsx               # Card, Spinner, ErrorState, EmptyState, Badge, Field, Stat
│
├── mocks/                         # mock-бэкенд
│   ├── browser.ts
│   ├── data/generateCells.ts      # детерминированная генерация сетки
│   ├── data/generateMeasurements.ts
│   ├── data/scenarios.ts
│   └── handlers/{cells,measurements,scenarios}.ts
│
├── main.tsx                       # точка входа: старт MSW → рендер
└── styles.css
```

## Разделение ответственности

| Ответственность | Где находится | Пример |
| --- | --- | --- |
| Представление | `ui/*View.tsx`, `shared/ui` | `GridTableView` получает массив и колбэки |
| Состояние представления | `features/*/model/*Slice.ts` | `filtersSlice` хранит фильтры реестра |
| Доменная логика | `entities/*/lib/*.ts` | `calcPriority`, `calcScenarioEffect` |
| Доступ к данным | `features/*/api/*.ts` + `shared/api/baseApi.ts` | `getCells`, `createScenario` |
| Конфигурация | `shared/config/env.ts` | единственное место чтения `import.meta.env` |
| Сборка приложения | `app/` | `store.ts`, `AppProviders`, `AppRouter` |

## Состав глобального состояния

| Срез | Назначение | Где объявлен |
| --- | --- | --- |
| `api` | кэш RTK Query, статусы запросов | `shared/api/baseApi.ts` |
| `auth` | текущая роль пользователя | `app/model/authSlice.ts` |
| `cellSelection` | выбранная ячейка (разделяется тремя фичами) | `entities/cell` |
| `gridFilters` | фильтры реестра | `features/city-grid` |
| `airQualityView` | выбранный загрязнитель и период | `features/air-quality` |
| `scenarioDraft` | черновик сценария | `features/green-scenarios` |

## Контракт mock API

| Метод | Путь | Ответ |
| --- | --- | --- |
| GET | `/api/cells` | `{ items, total, page, pageSize }` с рассчитанным индексом |
| GET | `/api/cells/districts` | список районов |
| GET | `/api/cells/:id` | ячейка с разбивкой индекса |
| GET | `/api/cells/summary/city` | сводные показатели по городу |
| GET | `/api/cells/:id/measurements?days=30` | ряд суточных наблюдений |
| GET | `/api/scenarios` | список сценариев с рассчитанным эффектом |
| POST | `/api/scenarios` | созданный сценарий (422 при ошибке валидации) |
| DELETE | `/api/scenarios/:id` | 204 |

Параметр `?failMe=1` на `/api/cells` возвращает HTTP 503 — так воспроизводится
ветка обработки ошибки без правки кода.
