# finbank360 frontend

React banking frontend built with Create React App. The backend defaults to `http://localhost:8080`.

## Run locally

```bash
npm install
npm start
```

To point the frontend at another backend, create a `.env` file with:

```text
REACT_APP_API_URL=http://localhost:8080
```

## Source layout

- `src/App.jsx` owns the current role-aware portal shell; `src/main.jsx` is the React entry module and CRA loads it from `src/index.js`.
- `src/components/` contains shared controls, layout, and dashboard cards.
- `src/pages/` contains auth, customer, employee, and admin view modules. `ResourcePage` provides a shared authenticated list view.
- `src/services/` contains the base HTTP client and domain API modules.
- `src/context/` and `src/hooks/` provide session state and reusable data helpers.
- `src/routes/` keeps role-specific route paths in one place.
- `src/utils/` contains shared constants, validation, and formatting helpers.

The API client sends bearer tokens on protected requests, supports JSON and multipart form data, and handles empty `204` responses.
