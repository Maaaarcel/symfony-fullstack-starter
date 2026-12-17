# Symfony Fullstack Starter

This is an opinionated boilerplate for fullstack Symfony applications.

## Features

- Symfony 8
- PHPStan
- PHP-CS-Fixer
- Twig-CS-Fixer
- Statically analyzed config files
- Vite integration
- TypeScript
- TailwindCSS
- Twig Components with improved directory layout (inspired
  by https://hugo.alliau.me/blog/posts/a-better-architecture-for-your-symfony-ux-twig-components)
- Dev and Prod docker images with FrankenPHP (inspired by https://github.com/dunglas/symfony-docker)
- OpenTelemetry auto instrumentation
- Local TLS certificate for development via [mkcert](https://github.com/filosottile/mkcert)

## Setup

You only need to delete the original `.gitignore` and replace it with `.gitignore.project`, then you are ready to go!

### Local TLS certificates

Install `mkcert` on your system and create a local CA:

```shell
mkcert -install
```

After that, start the docker compose stack with the `CAROOT` env variable. `CAROOT` is the path to your local CA you
just created. You can find it with this command:

```shell
mkcert -CAROOT
# Output (example): /home/<user>/.local/share/mkcert
```

You can add `CAROOT` to your shell config file (`.bashrc`, `.zshrc`, ...), so you don't have to set it every time you
start the compose stack:

```bashrc
export CAROOT=/home/<user>/.local/share/mkcert
```

If `CAROOT` is not set, caddy will use its internal self-signed certificates, causing a security warning in browsers
(that can be ignored).

And start the stack:

```shell
CAROOT=/home/<user>/.local/share/mkcert docker compose up -d
```

## Component directory layout

```
templates
└── components
    └── HelloWorld
        ├── main-controller.ts -> stimulus controller for the component
        ├── HelloWorld.html.twig -> twig template of the component
        └── HelloWorld.php -> PHP class for the component. Required to set the parameters in the AsTwigComponent attribute
```

## Disclaimer

This is not supposed to be "the right way" to structure a Symfony application. This is how _I_ like to structure my
applications, if you also like it, feel free to copy this repository.

## License

[MIT](./LICENSE)
