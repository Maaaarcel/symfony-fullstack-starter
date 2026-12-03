import {defineConfig, Plugin} from 'vite';
import tailwindcss from '@tailwindcss/vite';
import symfony from '@symfony/reprise/vite';

export default defineConfig({
    plugins: [
        tailwindcss(),
        fixStimulusIdentifiers(symfony({
            stimulus: {
                controllersJson: 'assets/controllers.json',
                controllersDirs: {
                    '': 'templates/components',
                    'global': 'assets/controllers',
                },
            },
            copy: [
                {
                    from: 'assets/resources',
                    to: 'resources',
                },
            ],
        }) as Plugin),
    ],
    input: {
        app: './assets/app.ts',
        styles: './assets/app.css',
    },
});

/**
 * Converts uppercase parts in the stimulus identifiers of controllers to kebab-case.
 * If a controller normally would be named HelloWorld--main, it is now named hello-world--main. This fixes an issue
 * in stimulus where ValueChanged callbacks are not triggered, when the controller identifier contains uppercase
 * characters.
 */
function fixStimulusIdentifiers(plugin: Plugin): Plugin {
    const originalLoad = plugin.load as (id: string) => string;
    plugin.load = function (id: string): string {
        const module = originalLoad.call(this, id);
        if (id === `\0virtual:symfony/controllers`) {
            return module.replace(
                /"([a-zA-Z\-]+)":/g,
                identifier => identifier.replaceAll(/([a-z])([A-Z])/g, '$1-$2').toLowerCase(),
            );
        }
        return module;
    };
    return plugin;
}
