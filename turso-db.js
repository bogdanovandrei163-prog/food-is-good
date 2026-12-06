// turso-db.js
import { createClient } from "https://esm.sh/@libsql/client@0.5.6/web";

// Вставьте URL вашей базы данных
const tursoUrl = "libsql://meal-planner-bogdanovandrei163-prog.aws-ap-southeast-2.turso.io";

// Вставьте ваш НОВЫЙ токен доступа
const tursoToken = "ВСТАВЬТЕ_СЮДА_ВАШ_НОВЫЙ_ТОКЕН";

export const db = createClient({
  url: tursoUrl,
  authToken: tursoToken,
});
