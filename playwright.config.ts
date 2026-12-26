import { defineConfig } from "@playwright/test";
export default defineConfig({testDir:"./e2e",use:{baseURL:"http://localhost:3000"},webServer:{command:"npm run dev",url:"http://localhost:3000",reuseExistingServer:!process.env.CI,env:{DEMO_PASSWORD:"test-demo-password",SESSION_SECRET:"test-only-session-secret-32-characters"}}});
