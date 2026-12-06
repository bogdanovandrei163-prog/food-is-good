// turso-db.js
import { createClient } from "https://esm.sh/@libsql/client@0.5.6/web";

// Вставьте URL вашей базы данных
const tursoUrl = "libsql://meal-planner-bogdanovandrei163-prog.aws-ap-southeast-2.turso.io";

// Вставьте ваш НОВЫЙ токен доступа
const tursoToken = "eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJ3NDBpMGZGNkVmR21BQ1lkdjVVMVRBIiwib3JnX2lkIjoxMDAwMzI2NDk3fQ.romTZihunvwG6MHFaicmkt6oV7vBEMUQYDE-4CdFFm0pm6QfX9pNDGMgKXPbfro1QUDA4DGZHZsitOayb4HDCA";

export const db = createClient({
  url: tursoUrl,
  authToken: tursoToken,
});
