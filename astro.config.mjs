import { defineConfig } from 'astro/config';
// Alamat GitHub Pages dikesan automatik semasa deploy
const [pemilik, repo] = (process.env.GITHUB_REPOSITORY || '/').split('/');
export default defineConfig({
  site: pemilik ? `https://${pemilik}.github.io` : undefined,
  base: repo && !repo.endsWith('.github.io') ? `/${repo}` : '/',
});
