const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

async function healthCheck() {
  try {
    const response = await fetch(`${BASE_URL}/api/health`);
    const data = await response.json();
    console.log(JSON.stringify(data, null, 2));
    process.exit(response.ok ? 0 : 1);
  } catch (error) {
    console.error("Health check failed:", error.message);
    process.exit(1);
  }
}

healthCheck();
