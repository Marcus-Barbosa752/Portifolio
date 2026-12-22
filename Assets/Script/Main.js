import { GetInfoInDataJson } from "./API.js"

const $ = (selector, scope = document) => scope.querySelector(selector)
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)]

function reveal(element, options = {}) {
    if (!element || typeof window.ScrollReveal !== "function") return
    window.ScrollReveal().reveal(element, options)
}

function setupContactForm() {
    const form = $("#formContato")
    if (!form) return

    const name = $("#InputNomeFormContato")
    const contact = $("#InputEmailOrTelefoneContato")
    const message = $("#InputMensagemFormContato")
    const status = $("#StatusFormContato")
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phonePattern = /^(?:\+55\s?)?(?:\(?\d{2}\)?\s?)?9?\d{4}-?\d{4}$/

    form.addEventListener("submit", event => {
        event.preventDefault()
        const validContact = emailPattern.test(contact.value.trim()) ||
            phonePattern.test(contact.value.trim())

        for (const field of [name, contact, message]) {
            field?.classList.toggle("campo-invalido", !field.value.trim())
        }

        if (!name?.value.trim() || !message?.value.trim() || !validContact) {
            if (status) status.textContent = "Preencha os campos corretamente."
            return
        }

        const text = [
            `Nome: ${name.value.trim()}`,
            `Contato: ${contact.value.trim()}`,
            `Mensagem: ${message.value.trim()}`
        ].join("\\n")

        window.open(`https://wa.me/5571991778968?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer")
        if (status) status.textContent = "Mensagem preparada para envio pelo WhatsApp."
        form.reset()
    })
}

function setupSlider(items) {
    const principal = $(".FigurePrincipal")
    const thumbnails = $("#InsertOthersFiguresBanner")
    const title = $("#InsetTitleNameProject")
    const description = $("#InsertBiographyProject")
    const accessButton = $("#BtnAcessarProjetoBanner")
    if (!principal || !thumbnails || !items.length) return

    let current = 0
    let interval = null
    let transitionTimer = null

    const render = () => {
        const item = items[current]
        title && (title.textContent = item.Titulo || "Projeto")
        description && (description.textContent = item.Descricao || "")
        principal.style.backgroundImage = `url("${item.Imagem}")`
        principal.setAttribute("role", "img")
        principal.setAttribute("aria-label", item.Titulo || "Imagem do banner")
        if (accessButton) {
            accessButton.onclick = () => {
                if (item.Acesso) window.open(item.Acesso, "_blank", "noopener,noreferrer")
            }
            accessButton.disabled = !item.Acesso
        }

        thumbnails.replaceChildren()
        items.forEach((thumbItem, index) => {
            if (index === current) return
            const button = document.createElement("button")
            button.type = "button"
            button.className = "FigureFilaBanner"
            button.style.backgroundImage = `url("${thumbItem.Imagem}")`
            button.setAttribute("aria-label", `Mostrar ${thumbItem.Titulo || "banner"}`)
            button.addEventListener("click", () => {
                current = index
                render()
                restart()
            })
            thumbnails.append(button)
        })
    }

    const next = () => {
        principal.classList.add("fade")
        clearTimeout(transitionTimer)
        transitionTimer = setTimeout(() => {
            current = (current + 1) % items.length
            render()
            principal.classList.remove("fade")
        }, 220)
    }

    const stop = () => clearInterval(interval)
    const start = () => {
        stop()
        if (items.length > 1) interval = setInterval(next, 5000)
    }
    const restart = start
    const container = principal.parentElement
    container?.addEventListener("mouseenter", stop)
    container?.addEventListener("mouseleave", start)
    container?.addEventListener("focusin", stop)
    container?.addEventListener("focusout", start)

    render()
    start()
}

function createProjectCard(project) {
    const card = document.createElement("article")
    card.className = "CardProjetosHome"

    const image = document.createElement("img")
    image.src = project.Image
    image.alt = `Imagem do projeto ${project.Nome}`
    image.loading = "lazy"

    const bottom = document.createElement("div")
    bottom.className = "Bottom"

    const heading = document.createElement("h4")
    heading.textContent = project.Nome

    const summary = document.createElement("p")
    summary.textContent = project.Descricao

    const actions = document.createElement("nav")
    const access = document.createElement("a")
    access.textContent = "Acessar"
    access.href = project.Link
    access.target = "_blank"
    access.rel = "noopener noreferrer"
    access.setAttribute("aria-label", `Acessar ${project.Nome}`)

    actions.append(access)
    bottom.append(heading, summary, actions)
    card.append(image, bottom)
    return card
}

function renderProjects(items) {
    const container = $("#ProjetosHome")
    if (!container) return

    container.replaceChildren()
    if (!items.length) {
        container.textContent = "Nenhum projeto disponível no momento."
        return
    }

    items.forEach((project, index) => {
        const card = createProjectCard(project)
        container.append(card)
        reveal(card, { delay: Math.min(index * 100, 500), origin: "bottom", distance: "30px" })
    })
}

function renderPythonProjects(items) {
    const container = $("#InsertProjetosHabilidades")
    if (!container) return

    container.replaceChildren()
    items.forEach(project => {
        const card = document.createElement("article")
        card.className = "CardProjetosHabilidades"

        const image = document.createElement("img")
        image.src = project.Image
        image.alt = project.Titulo
        image.loading = "lazy"

        const heading = document.createElement("h4")
        heading.textContent = project.Titulo

        const link = document.createElement("a")
        link.href = project.Link
        link.target = "_blank"
        link.rel = "noopener noreferrer"
        link.textContent = "Acessar"

        card.append(image, heading, link)
        container.append(card)
        reveal(card, { origin: "left", distance: "30px" })
    })
}

function renderServices(items) {
    const destinations = {
        WebdesignAndPrototipagem: $("#InsertCardWebDesignPrototipagem"),
        Sistemas: $("#InsertCardSistemas")
    }

    Object.values(destinations).forEach(container => container?.replaceChildren())

    items.forEach(service => {
        const container = destinations[service.Categoria]
        if (!container) return

        const card = document.createElement("article")
        card.className = "CardServico"

        const heading = document.createElement("h4")
        heading.textContent = service.Titulo

        const image = document.createElement("img")
        image.src = service.Capa
        image.alt = service.Titulo
        image.loading = "lazy"

        const description = document.createElement("p")
        description.textContent = service.Sobre

        const link = document.createElement("a")
        link.href = service.Link
        link.textContent = "Saiba mais"

        card.append(heading, image, description, link)
        container.append(card)
    })
}

function setupResumeViewer() {
    const toggle = $("#BtnVisualizarCurriculo")
    const close = $("#BtnFecharPortifolioMobile")
    const frame = $("#IframeCurriculoPage")
    if (!toggle || !frame) return

    const setOpen = open => {
        frame.classList.toggle("IframeCurriculoPageActive", open)
        toggle.setAttribute("aria-expanded", String(open))
        toggle.textContent = open ? "Fechar" : "Visualizar"
        if (close) close.style.display = open && innerWidth <= 900 ? "block" : "none"
    }

    toggle.addEventListener("click", () => setOpen(!frame.classList.contains("IframeCurriculoPageActive")))
    close?.addEventListener("click", () => setOpen(false))
}

async function init() {
    setupContactForm()
    setupResumeViewer()

    $$(".CardHabilidades, .CardTemaProjetos, .LeftSobre, .MinhaFoto").forEach((element, index) => {
        reveal(element, { delay: Math.min(index * 80, 400), origin: "bottom", distance: "35px" })
    })

    const result = await GetInfoInDataJson(["Banner", "Projetos", "Python", "Servicos"])
    if (!result.status) {
        const projects = $("#ProjetosHome")
        if (projects) projects.textContent = "Não foi possível carregar os projetos. Tente novamente mais tarde."
        return
    }

    setupSlider(result.data.Banner || [])
    renderProjects(result.data.Projetos || [])
    renderPythonProjects(result.data.Python || [])
    renderServices(result.data.Servicos || [])
}

document.addEventListener("DOMContentLoaded", init)
