 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/README.md b/README.md
new file mode 100644
index 0000000000000000000000000000000000000000..6fe2fdb7f2efecd93461937c2da4d3cf79762e49
--- /dev/null
+++ b/README.md
@@ -0,0 +1,26 @@
+# Whether Weather SaaS App
+
+This repository contains a React + Vite weather dashboard with glassmorphic design.
+
+## Included weather modules
+- Current weather (`/current.json`)
+- Forecast (`/forecast.json`)
+- Historical (`/history.json`)
+- Marine (`/marine.json`)
+- Location search (`/search.json`)
+
+## API configuration
+- Base URL: `https://api.weatherapi.com/v1`
+- API key currently wired in code: `key`
+
+## Run locally
+```bash
+npm install
+npm run dev
+```
+
+## Build
+```bash
+npm run build
+npm run preview
+```
 
EOF
)
