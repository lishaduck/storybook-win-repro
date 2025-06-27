import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { sveltekit } from '@sveltejs/kit/vite';
import path from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [sveltekit()],
	test: {
		projects: [
			{
				plugins: [
					storybookTest({
						configDir: path.join(import.meta.dirname, '.storybook'),
						storybookScript: 'pnpm exec storybook --ci'
					})
				],
				test: {
					// Enable browser mode
					browser: {
						enabled: true,
						// Make sure to install Playwright
						provider: 'playwright',
						headless: true,
						instances: [{ browser: 'chromium' }]
					},
					setupFiles: ['./.storybook/vitest.setup.ts']
				}
			}
		]
	}
});
