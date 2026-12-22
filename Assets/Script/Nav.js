"use strict"

document.addEventListener("DOMContentLoaded", () => {
    const $ = id => document.getElementById(id)
    const sections = {
        home: null,
        habilidades: $("SessaoHabilidades"),
        perfil: $("SessaoPerfil"),
        servicos: $("SessaoServico")
    }

    const desktopIndicator = $("SessionIndicator")
    const mobileIndicator = $("IndicatorSessionMobile")
    const mobileMenu = $("MenuFloatMobile")
    const menuButton = $("BtnMenu")

    const controls = {
        home: [$("LiHome"), $("BtnPaginaInicialMobile")],
        habilidades: [$("LiHabilidades"), $("BtnHablilidadesMobile")],
        perfil: [$("LiPerfil"), $("BtnPerfilMobile")],
        servicos: [$("BtnServicos"), $("BtnOpenServicosMobile")]
    }

    const indicatorPositions = {
        home: { left: 0, width: 130, top: 45 },
        habilidades: { left: 148, width: 118, top: 100 },
        perfil: { left: 285, width: 66, top: 153 }
    }

    let active = "home"

    function showSection(key) {
        Object.values(sections).forEach(section => section?.classList.remove("OpenSection"))
        sections[key]?.classList.add("OpenSection")
        document.body.style.overflowY = key === "home" ? "auto" : "hidden"
        active = key

        const position = indicatorPositions[key]
        if (position) {
            if (desktopIndicator) {
                desktopIndicator.style.left = `${position.left}px`
                desktopIndicator.style.width = `${position.width}px`
            }
            if (mobileIndicator) {
                mobileIndicator.style.top = `${position.top}px`
                mobileIndicator.style.width = "100px"
                mobileIndicator.style.height = "1px"
            }
        } else {
            if (desktopIndicator) desktopIndicator.style.width = "0"
            if (mobileIndicator) mobileIndicator.style.width = "0"
        }

        mobileMenu?.classList.remove("MenuFloatMobileActivate")
        menuButton?.classList.remove("Activate")
    }

    Object.entries(controls).forEach(([key, elements]) => {
        elements.forEach(element => element?.addEventListener("click", () => showSection(key)))
    })

    // Pré-visualização do indicador ao passar o mouse no menu desktop.
    Object.entries(indicatorPositions).forEach(([key, position]) => {
        const element = controls[key][0]
        element?.addEventListener("mouseenter", () => {
            if (!desktopIndicator || active === "servicos") return
            desktopIndicator.style.left = `${position.left}px`
            desktopIndicator.style.width = `${position.width}px`
        })
        element?.addEventListener("mouseleave", () => {
            if (!desktopIndicator || active === "servicos") return
            const current = indicatorPositions[active]
            if (current) {
                desktopIndicator.style.left = `${current.left}px`
                desktopIndicator.style.width = `${current.width}px`
            }
        })
    })

    menuButton?.addEventListener("click", () => {
        const opened = mobileMenu?.classList.toggle("MenuFloatMobileActivate")
        menuButton.classList.toggle("Activate", Boolean(opened))
        menuButton.setAttribute("aria-expanded", String(Boolean(opened)))
    })

    showSection("home")
})
