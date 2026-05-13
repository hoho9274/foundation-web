import webPush from "web-push";

console.log("Generating VAPID keys for Web Push notifications...");
console.log("");

const vapidKeys = webPush.generateVAPIDKeys();

console.log("Add these to your .env file:");
console.log("");
console.log(`NEXT_PUBLIC_VAPID_PUBLIC_KEY=${vapidKeys.publicKey}`);
console.log(`VAPID_PRIVATE_KEY=${vapidKeys.privateKey}`);
console.log(`VAPID_SUBJECT=mailto:admin@yourapp.com`);
console.log("");
console.log("The public key is safe to expose to the browser.");
console.log("The private key MUST remain secret (server-only).");
