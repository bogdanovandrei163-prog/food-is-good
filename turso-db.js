// turso-db.js
import { createClient } from "https://esm.sh/@libsql/client@0.5.6/web";

// URL вашей базы данных
const tursoUrl = "libsql://meal-planner-bogdanovandrei163-prog.aws-ap-southeast-2.turso.io";

// ⚠️ ВСТАВЬТЕ СЮДА НОВЫЙ ТОКЕН (созданный после удаления старого)
const tursoToken = "eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9.eyJhIjoicnciLCJpYXQiOjE3OTY2MzMyMTIsImlkIjoiMDFhMjRiMzktYzkwMS03NjdiLTgxMmMtZTliMzY1NjQzM2U1Iiwia2lkIjoiSW5yeERHRXdHSmpmZ3M1c3hXT0tvenhibngtZmU4RU1QZ0VYOEprWE5IMCIsInJpZCI6Ijc5ZGFiOTdjLTUzNGEtNDdkZS04OWFlLWIwZWQ0M2UzMmQ5YyJ9.PvFbxNWZK8uSgXZW9Kc7zt7QLbAzSerBeDiXjwWhmgiXYMWGLXC6HuCc9MRdsFjGdj-5bQWAgHLp9SXczoAaAQ";

export const db = createClient({
  url: tursoUrl,
  authToken: tursoToken,
});
db.execute("PRAGMA foreign_keys = ON;").catch(err => console.error("PRAGMA error:", err));
