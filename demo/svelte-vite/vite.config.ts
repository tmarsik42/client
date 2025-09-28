import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, loadEnv } from 'vite';
import path from 'node:path';

export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, process.cwd());

	return {
		plugins: [sveltekit(), tailwindcss()],
		resolve: {
			alias: {
				// Force Vite to load the browser ESM bundle
				'@strapi/client': path.resolve(__dirname, '../../dist/bundle.browser.mjs')
			}
		},
		optimizeDeps: { include: ['@strapi/client'] },
		ssr: { noExternal: ['@strapi/client'] },
		define: {
			'process.env.FULL_ACCESS_TOKEN': JSON.stringify(env.FULL_ACCESS_TOKEN),
			'process.env.READ_ONLY_TOKEN': JSON.stringify(env.READ_ONLY_TOKEN)
		},
		server: { port: 5175 }
	};
});
