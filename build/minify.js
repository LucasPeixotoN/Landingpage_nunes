
const fs = require("fs/promises");
const path = require("path");

const { minify: minifyHTML } = require("html-minifier-terser");
const CleanCSS = require("clean-css");
const { minify: minifyJS } = require("terser");

const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");

const IGNORE = [
    "node_modules",
    ".git",
    "dist",
    "build"
];

async function processFile(source, destination) {
    const extension = path.extname(source).toLowerCase();

    const content = await fs.readFile(source, "utf8");

    await fs.mkdir(path.dirname(destination), {
        recursive: true
    });

    let result = content;

    // Minificar HTML
    if (extension === ".html") {
        result = await minifyHTML(content, {
            collapseWhitespace: true,
            removeComments: true,
            removeOptionalTags: false,
            removeAttributeQuotes: false,
            minifyCSS: true,
            minifyJS: true
        });
    }

    // Minificar CSS
    else if (extension === ".css") {
        const output = new CleanCSS().minify(content);

        if (output.errors.length) {
            throw new Error(output.errors.join("\n"));
        }

        result = output.styles;
    }

    // Minificar JavaScript
    else if (extension === ".js") {
        const output = await minifyJS(content);

        if (!output.code) {
            throw new Error(`Falha ao minificar: ${source}`);
        }

        result = output.code;
    }

    await fs.writeFile(destination, result, "utf8");

    console.log(`Processado: ${path.relative(ROOT, source)}`);
}

async function processDirectory(sourceDir, destinationDir) {
    const entries = await fs.readdir(sourceDir, {
        withFileTypes: true
    });

    for (const entry of entries) {
        const source = path.join(sourceDir, entry.name);
        const destination = path.join(destinationDir, entry.name);

        if (entry.isDirectory()) {
            if (IGNORE.includes(entry.name)) continue;

            await processDirectory(source, destination);
        }

        else if (entry.isFile()) {
            // Não copiar arquivos de configuração do npm
            if (
                entry.name === "package.json" ||
                entry.name === "package-lock.json"
            ) continue;

            const extension = path.extname(entry.name).toLowerCase();

            if ([".html", ".css", ".js"].includes(extension)) {
                await processFile(source, destination);
            } else {
                await fs.mkdir(path.dirname(destination), {
                    recursive: true
                });

                await fs.copyFile(source, destination);
            }
        }
    }
}

async function build() {
    try {
        await fs.rm(DIST, {
            recursive: true,
            force: true
        });

        await fs.mkdir(DIST, {
            recursive: true
        });

        console.log("Iniciando minificação...\n");

        await processDirectory(ROOT, DIST);

        console.log("\nBuild finalizado com sucesso!");
        console.log("Arquivos disponíveis na pasta dist/");
    } catch (error) {
        console.error("\nErro durante a minificação:", error);
        process.exitCode = 1;
    }
}

build();
