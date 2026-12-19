// Copia o app para a pasta www, que é a que vai dentro dos apps (Android, Linux e Windows).
import { cpSync, mkdirSync, rmSync } from "node:fs";

const arquivos = ["index.html", "app.js", "categorias.js", "style.css", "icone.svg"];

rmSync("www", { recursive: true, force: true });
mkdirSync("www");
for (const arquivo of arquivos) cpSync(arquivo, `www/${arquivo}`);
cpSync("design/padrao/zt-apps.css", "www/zt-apps.css");
cpSync("design/padrao/zt-comum.js", "www/zt-comum.js");
cpSync("design/padrao/fontes", "www/fontes", { recursive: true });

console.log(`Copiados para www/: ${arquivos.join(", ")}, zt-apps.css, zt-comum.js e fontes/`);
