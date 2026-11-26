import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

function scriptAtBodyEnd() {
  return {
    name: 'script-at-body-end',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        const match = html.match(/\s*<script type="module" crossorigin src="[^"]+"><\/script>/)
        if (!match) return html
        return html.replace(match[0], '').replace('</body>', `  ${match[0].trim()}\n  </body>`)
      },
    },
  }
}

export default defineConfig({
  // Relative paths: the build works in any folder (e.g. username.github.io/<repo-name>/)
  base: './',
  plugins: [tailwindcss(), scriptAtBodyEnd()],
})
