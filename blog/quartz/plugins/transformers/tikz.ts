import { Code, Root as MdRoot } from "mdast"
import { QuartzTransformerPlugin } from "../types"
import { visit } from "unist-util-visit"
import { load, tex, dvi2svg } from "node-tikzjax"
import crypto from "crypto"
import fs from "fs"
import path from "path"

// FULL DISCLOSURE: AI GENERATED

const CACHE_DIR = path.resolve("quartz", ".quartz-cache", "tikz")

if (!fs.existsSync(CACHE_DIR)) {
    fs.mkdirSync(CACHE_DIR, { recursive: true })
}

const memoryCache = new Map<string, string>()

let loadPromise: Promise<void> | null = null
function initTikz() {
    if (!loadPromise) {
        loadPromise = load()
    }
    return loadPromise
}

function getHash(content: string): string {
    return crypto.createHash("sha256").update(content).digest("hex")
}

let compileLock: Promise<any> = Promise.resolve()
function queueTex<T>(fn: () => Promise<T>): Promise<T> {
    const next = compileLock.then(fn, fn)
    compileLock = next
    return next
}

async function renderTikz(input: string, filePath?: string): Promise<string> {
    let content = input.trim()
    content = content
        .replace(/\\begin{document}/g, "")
        .replace(/\\end{document}/g, "")
        .replace(/\\documentclass(?:\[[^\]]*\])?\{[^}]*\}/g, "")
        .replace(/\\begin{tikzpicture}/g, "")
        .replace(/\\end{tikzpicture}/g, "")

    const fullInput = `\\begin{document}
\\begin{tikzpicture}
${content}
\\end{tikzpicture}
\\end{document}`

    const hash = getHash(fullInput)
    const cacheFile = path.join(CACHE_DIR, `${hash}.svg`)
    if (memoryCache.has(hash)) {
        return memoryCache.get(hash)!
    }

    if (fs.existsSync(cacheFile)) {
        const cachedSvg = await fs.promises.readFile(cacheFile, "utf-8")
        memoryCache.set(hash, cachedSvg)
        return cachedSvg
    }

    return queueTex(async () => {
        if (fs.existsSync(cacheFile)) {
            const cached = await fs.promises.readFile(cacheFile, "utf-8")
            memoryCache.set(hash, cached)
            return cached
        }

        await initTikz()

        try {
            const dvi = await tex(fullInput, {
                showConsole: false,
                tikzLibraries: "arrows.meta,positioning,calc",
            })

            let svg = await dvi2svg(dvi)
            svg = svg
                .replaceAll(/("#000"|"black")/g, `"currentColor"`)
                .replaceAll(/("#fff"|"white")/g, `"var(--background-primary)"`)

            const wrappedSvg = `<div class="tikz">${svg}</div>`

            await fs.promises.writeFile(cacheFile, wrappedSvg, "utf-8")
            memoryCache.set(hash, wrappedSvg)
            return wrappedSvg
        } catch (err: any) {
            console.error(
                `\n[TikZ Error] Failed in ${filePath || "unknown file"}:\n` +
                    `---------------- Snippet ----------------\n` +
                    input.slice(0, 300) +
                    (input.length > 300 ? "\n..." : "") +
                    `\n-----------------------------------------\n` +
                    `Error: ${err?.message || err}\n`,
            )
            return `<pre class="tikz-error" style="color: red; border: 1px solid red; padding: 1em;">TikZ Render Error: ${err?.message || "Syntax error"}</pre>`
        }
    })
}

export const TikzJax: QuartzTransformerPlugin = () => {
    return {
        name: "TikzJax",
        markdownPlugins() {
            return [
                () => async (tree: MdRoot, file) => {
                    const tikzNodes: Code[] = []

                    visit(tree, "code", (node: Code) => {
                        if (node.lang === "tikz") {
                            tikzNodes.push(node)
                        }
                    })

                    if (tikzNodes.length === 0) return

                    await Promise.all(
                        tikzNodes.map(async (node) => {
                            const svg = await renderTikz(node.value, file?.data?.filePath)
                            const htmlNode = node as any
                            htmlNode.type = "html"
                            htmlNode.value = svg
                            delete htmlNode.lang
                        }),
                    )
                },
            ]
        },
        externalResources() {
            return {
                css: [
                    {
                        content: "https://cdn.jsdelivr.net/npm/node-tikzjax@latest/css/fonts.css",
                    },
                ],
            }
        },
    }
}
