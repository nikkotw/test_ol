const fs = require('fs');
const path = require('path');

const vercelConfigPath = path.join(__dirname, 'public', 'vercel.json');

const config = {
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Content-Security-Policy",
          "value": `default-src 'self' ${process.env.VUE_APP_FRONT_URL}; style-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com ${process.env.VUE_APP_FRONT_URL}; style-src-elem 'self' 'unsafe-inline' https://cdnjs.cloudflare.com ${process.env.VUE_APP_FRONT_URL}; connect-src 'self' https://api.oliverlist.com; frame-ancestors 'self'; form-action 'self'; img-src 'self' data:; font-src 'self' https://cdnjs.cloudflare.com; script-src 'self' 'unsafe-inline' https://js-eu1.hs-scripts.com ${process.env.VUE_APP_FRONT_URL};`
        },
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "SAMEORIGIN"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ]
};

// Asegurar que el directorio existe
if (!fs.existsSync(path.dirname(vercelConfigPath))) {
  fs.mkdirSync(path.dirname(vercelConfigPath), { recursive: true });
}

// Escribir el archivo en la carpeta correcta
fs.writeFileSync(vercelConfigPath, JSON.stringify(config, null, 2));

console.log(`Config generado en ${vercelConfigPath}`);
