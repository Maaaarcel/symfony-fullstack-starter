<?php

declare(strict_types = 1);

namespace Symfony\Component\DependencyInjection\Loader\Configurator;

return App::config([
    'when@dev' => [
        'web_profiler' => [
            'toolbar' => true,
        ],
        'framework' => [
            'profiler' => true,
        ],
    ],
    'when@test' => [
        'framework' => [
            'profiler' => [
                'collect' => false,
            ],
        ],
    ],
]);
