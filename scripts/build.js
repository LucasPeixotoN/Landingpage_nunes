
const fs = require("fs");
const path = require("path");

const CleanCSS = require("clean-css");
const { minify: minifyJS } = require("terser");
const { minify: minifyHTML } = require("html-minifier-terser");

const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");

// Pastas e arquivos que não devem ser copiados.
 const IGNORE = [
    "node_modules",
    "dist",
    ".git",
    ".github",
    "scripts",
    ".gitignore",
    "package.json",
    "package-lock.json",
    "README.md",
    "LICENSE"
];

// Minificação de arquivos
async function processFile(source, destination) {
    const extension = path.extname(source).toLowerCase();
    const content = await fs.promises.readFile(source, "utf8");


    let result = content;

    if (extension === ".html") {
        result = await minifyHTML(content, {
            collapseWhitespace: true,
            removeComments: true,
            minifyCSS: true,
            minifyJS: true
        });
    }

    else if (extension === ".css") {
        const output = new CleanCSS().minify(content);

        if (output.errors.length) {
            throw new Error(output.errors.join("\n"));
        }

        result = output.styles;
    }

    else if (extension === ".js") {
        const output = await minifyJS(content, {
            compress: true,
            mangle: true,
            format: {
                comments: false
            }
        });

        if (!output.code) {
            throw new Error("Falha ao minificar JavaScript.");
        }

        result = output.code;
    }

    await fs.promises.mkdir(path.dirname(destination), {
        recursive: true
    });

    await fs.promises.writeFile(destination, result);
}

// Percorre as pastas
async function processDirectory(directory, outputDirectory) {
    const files = await fs.promises.readdir(directory, {
        withFileTypes: true
    });

    for (const file of files) {
        if (IGNORE.includes(file.name)) continue;

        const source = path.join(directory, file.name);
        const destination = path.join(outputDirectory, file.name);

        if (file.isDirectory()) {
            await processDirectory(source, destination);
            continue;
        }

        const extension = path.extname(file.name).toLowerCase();

        if ([".html", ".css", ".js"].includes(extension)) {
            await processFile(source, destination);
        } else {
            await fs.promises.mkdir(path.dirname(destination), {
                recursive: true
            });

            await fs.promises.copyFile(source, destination);
        }

        console.log(`Processado: ${file.name}`);
    }
}

// Executa o build
async function build() {
    try {
        console.log("Iniciando minificação...\n");

        await fs.promises.rm(DIST, {
            recursive: true,
            force: true
        });

        await fs.promises.mkdir(DIST, {
            recursive: true
        });

        await processDirectory(ROOT, DIST);

        console.log("\nBuild concluído com sucesso!");
        console.log("Arquivos disponíveis em: dist/");
    } catch (error) {
        console.error("\nErro no build:", error);
        process.exitCode = 1;
    }
}

build();
