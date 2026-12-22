const DATA_URL = new URL("../Data/Dados.json", import.meta.url)

const REQUIRED_FIELDS = {
    Banner: ["Titulo", "Descricao", "Acesso", "Imagem"],
    Projetos: ["Nome", "Image", "Descricao", "Link", "IsGitHub", "IsAcessoLink"],
    Python: ["Image", "Titulo", "Link"],
    Servicos: ["Capa", "Titulo", "Sobre", "Link"]
}

function flattenSection(data, key) {
    const section = data.find(item => Object.hasOwn(item, key))?.[key]
    if (!section) return []

    if (Array.isArray(section)) return section

    if (typeof section === "object") {
        return Object.entries(section).flatMap(([categoria, items]) =>
            Array.isArray(items)
                ? items.map(item => ({ ...item, Categoria: categoria }))
                : []
        )
    }

    return []
}

function validateItems(items, fields, section) {
    return items.every((item, index) => {
        const valid = item && typeof item === "object" &&
            fields.every(field => Object.hasOwn(item, field) &&
                item[field] !== "" && item[field] !== null && item[field] !== undefined)

        if (!valid) console.warn(`Dados inválidos em ${section}, item ${index + 1}.`)
        return valid
    })
}

export async function GetInfoInDataJson(keys = Object.keys(REQUIRED_FIELDS)) {
    try {
        const response = await fetch(DATA_URL, { cache: "no-cache" })
        if (!response.ok) throw new Error(`Falha ao carregar Dados.json (${response.status}).`)

        const data = await response.json()
        if (!Array.isArray(data)) throw new TypeError("O arquivo Dados.json precisa conter uma lista.")

        const requestedKeys = Array.isArray(keys) ? keys : [keys]
        const result = {}

        for (const key of requestedKeys) {
            const fields = REQUIRED_FIELDS[key]
            if (!fields) {
                console.warn(`Seção desconhecida: ${key}`)
                result[key] = []
                continue
            }

            const items = flattenSection(data, key)
            result[key] = validateItems(items, fields, key) ? items : []
        }

        return { status: true, data: result }
    } catch (error) {
        console.error("Não foi possível carregar os dados do portfólio:", error)
        return { status: false, data: null, error }
    }
}
