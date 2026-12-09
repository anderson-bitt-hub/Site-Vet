
(() => {
    const WHATSAPP_NUMERO = "555491634288";

    // ======================
    // CARROSSEL (HOME)
    // ======================
    const items = document.querySelectorAll(".item");
    const dots = document.querySelectorAll(".dot");
    const numberIndicator = document.querySelector(".numbers");
    const list = document.querySelector(".list");
    const prevButton = document.getElementById("prev");
    const nextButton = document.getElementById("next");

    let active = 0;
    let timer;

    function showSlide(index) {
        items.forEach((item, i) =>
            item.classList.toggle("active", i === index)
        );

        dots.forEach((dot, i) =>
            dot.classList.toggle("active", i === index)
        );

        if (numberIndicator) {
            numberIndicator.textContent = String(index + 1).padStart(2, "0");
        }
    }

    function nextSlide() {
        if (!items.length) return;
        active = (active + 1) % items.length;
        showSlide(active);
    }

    function prevSlide() {
        if (!items.length) return;
        active = (active - 1 + items.length) % items.length;
        showSlide(active);
    }

    function startTimer() {
        clearInterval(timer);
        if (items.length > 1) {
            timer = setInterval(nextSlide, 5000);
        }
    }

    if (items.length) {
        if (prevButton) {
            prevButton.addEventListener("click", () => {
                prevSlide();
                startTimer();
            });
        }

        if (nextButton) {
            nextButton.addEventListener("click", () => {
                nextSlide();
                startTimer();
            });
        }

        dots.forEach((dot, index) => {
            dot.addEventListener("click", () => {
                active = index;
                showSlide(active);
                startTimer();
            });
        });

        if (list) {
            list.addEventListener("mouseenter", () => clearInterval(timer));
            list.addEventListener("mouseleave", startTimer);
        }

        showSlide(active);
        startTimer();
    }

    // ======================
    // MENU MOBILE
    // ======================
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            const aberto = navMenu.classList.toggle("active");
            menuToggle.setAttribute("aria-expanded", String(aberto));
        });

        navMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    // ======================
    // FADE ENTRE PÁGINAS
    // ======================
    window.addEventListener("load", () => {
        document.body.classList.add("loaded");
    });

    document.querySelectorAll("a[href]").forEach(link => {
        link.addEventListener("click", event => {
            const href = link.getAttribute("href");

            if (
                !href.startsWith("#") &&
                !href.startsWith("http") &&
                !href.startsWith("mailto:") &&
                !href.startsWith("tel:")
            ) {
                event.preventDefault();
                document.body.classList.remove("loaded");

                setTimeout(() => {
                    window.location.href = href;
                }, 300);
            }
        });
    });

    // ======================
    // ANIMAÇÃO DAS LOGOS (SOBRE)
    // ======================
    document.querySelectorAll(".logo-item").forEach(logo => {
        let x = 0;
        let y = 0;

        let dirX = Math.random() > 0.5 ? 1 : -1;
        let dirY = Math.random() > 0.5 ? 1 : -1;

        function floatLogo() {
            x += dirX * 0.3;
            y += dirY * 0.3;

            if (x > 5 || x < -5) dirX *= -1;
            if (y > 5 || y < -5) dirY *= -1;

            logo.style.transform = `translate(${x}px, ${y}px)`;
            requestAnimationFrame(floatLogo);
        }

        floatLogo();
    });

    // ======================
    // FORMULÁRIO DE VISITAS
    // ======================
    const form = document.getElementById("form-visitas");

    if (!form) return;

    const inicio = document.getElementById("inicio");
    const fim = document.getElementById("fim");
    const caes = document.getElementById("caes");
    const gatos = document.getElementById("gatos");
    const erro = document.getElementById("form-erro");

    const nomeInput = form.elements.nome;
    const bairroInput = form.elements.bairro;
    const ruaInput = form.elements.rua;
    const referenciaInput = form.elements.referencia;
    const tipoResidencia = form.elements.tipo_residencia;
    const numeroResidencia = form.elements.numero_residencia;
    const labelNumeroResidencia = document.getElementById("label-numero");
    const medicacaoSelect = form.elements.medicacao;
    const campoMedicamentos = document.getElementById("campo-medicamentos");
    const medicamentosInput = form.elements.medicamentos;

    function capitalizar(texto) {
        return texto.toLowerCase().replace(
            /(?:^|\s|['-])\S/g,
            letra => letra.toUpperCase()
        );
    }

    function aplicarCapitalizacao(input) {
        const posicao = input.selectionStart;

        input.value = capitalizar(input.value);

        if (document.activeElement === input) {
            input.setSelectionRange(posicao, posicao);
        }
    }

    nomeInput.addEventListener("input", () =>
        aplicarCapitalizacao(nomeInput)
    );

    bairroInput.addEventListener("input", () =>
        aplicarCapitalizacao(bairroInput)
    );

    ruaInput.addEventListener("input", () =>
        aplicarCapitalizacao(ruaInput)
    );

    referenciaInput.addEventListener("input", () =>
        aplicarCapitalizacao(referenciaInput)
    );

    tipoResidencia.addEventListener("change", () => {
        const apartamento = tipoResidencia.value === "Apartamento";
        labelNumeroResidencia.textContent = apartamento
            ? "N° do apartamento"
            : "N° da casa";
        numeroResidencia.placeholder = apartamento
            ? "Ex.: 3º andar"
            : "Ex.: 125";
    });

    medicacaoSelect.addEventListener("change", () => {
        const precisaMedicacao = medicacaoSelect.value === "Sim";
        campoMedicamentos.hidden = !precisaMedicacao;
        medicamentosInput.required = precisaMedicacao;

        if (!precisaMedicacao) medicamentosInput.value = "";
    });

    nomeInput.addEventListener("blur", () => {
        nomeInput.value = capitalizar(nomeInput.value.trim());
    });

    bairroInput.addEventListener("blur", () => {
        bairroInput.value = capitalizar(bairroInput.value.trim());
    });

    ruaInput.addEventListener("blur", () => {
        ruaInput.value = capitalizar(ruaInput.value.trim());
    });

    referenciaInput.addEventListener("blur", () => {
        referenciaInput.value = capitalizar(referenciaInput.value.trim());
    });

    // DATAS NATIVAS
    function dataHojeISO() {
        const hoje = new Date();
        const ano = hoje.getFullYear();
        const mes = String(hoje.getMonth() + 1).padStart(2, "0");
        const dia = String(hoje.getDate()).padStart(2, "0");
        return `${ano}-${mes}-${dia}`;
    }

    function converterData(valor) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) return null;

        const data = new Date(valor + "T00:00:00");
        return Number.isNaN(data.getTime()) ? null : data;
    }

    function formatarData(valor) {
        const partes = valor.split("-");
        return partes.length === 3
            ? `${partes[2]}/${partes[1]}/${partes[0]}`
            : valor;
    }

    inicio.min = dataHojeISO();
    fim.min = dataHojeISO();

    inicio.addEventListener("change", () => {
        fim.min = inicio.value || dataHojeISO();
        if (fim.value && fim.value < fim.min) fim.value = "";
        erro.hidden = true;
    });

    fim.addEventListener("change", () => {
        erro.hidden = true;
    });

    function dataHoje() {
        return converterData(dataHojeISO());
    }

    function exibirErro(mensagem) {
        erro.textContent = mensagem;
        erro.hidden = false;
    }

    // VALIDAR DATAS
    function validarDatas() {
        const dataInicio = converterData(inicio.value);
        const dataFim = converterData(fim.value);

        if (inicio.value && !dataInicio) {
            exibirErro("Selecione uma data inicial válida.");
            return false;
        }

        if (fim.value && !dataFim) {
            exibirErro("Selecione uma data final válida.");
            return false;
        }

        if (dataInicio && dataInicio < dataHoje()) {
            exibirErro("A data de início não pode ser anterior a hoje.");
            return false;
        }

        if (dataFim && dataFim < dataHoje()) {
            exibirErro("A data de fim não pode ser anterior a hoje.");
            return false;
        }

        if (dataInicio && dataFim && dataFim < dataInicio) {
            exibirErro("A data de fim não pode ser antes do início.");
            return false;
        }

        erro.hidden = true;
        return true;
    }

    inicio.addEventListener("change", validarDatas);
    fim.addEventListener("change", validarDatas);

    // PLURALIZAÇÃO
    function plural(qtd, singular, pluralTxt) {
        return `${qtd} ${qtd === 1 ? singular : pluralTxt}`;
    }

    // ENVIO DO FORMULÁRIO
    form.addEventListener("submit", event => {
        event.preventDefault();
        erro.hidden = true;

        nomeInput.value = capitalizar(nomeInput.value.trim());
        bairroInput.value = capitalizar(bairroInput.value.trim());
        ruaInput.value = capitalizar(ruaInput.value.trim());
        referenciaInput.value = capitalizar(referenciaInput.value.trim());

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        if (!validarDatas()) return;

        const dataInicio = converterData(inicio.value);
        const dataFim = converterData(fim.value);

        const qtdCaes = Number(caes.value) || 0;
        const qtdGatos = Number(gatos.value) || 0;

        if (qtdCaes < 0 || qtdGatos < 0) {
            exibirErro("A quantidade de animais não pode ser negativa.");
            return;
        }

        if (qtdCaes + qtdGatos === 0) {
            exibirErro("Informe pelo menos 1 cão ou 1 gato.");
            caes.focus();
            return;
        }

        const dias = Math.round(
            (dataFim - dataInicio) / 86400000
        ) + 1;

        const animais = [];

        if (qtdCaes) {
            animais.push(plural(qtdCaes, "cão", "cães"));
        }

        if (qtdGatos) {
            animais.push(plural(qtdGatos, "gato", "gatos"));
        }

     const linhas = [
    "Olá, Gabriela!",
    "Vou viajar e gostaria de um orçamento para visitas em casa.",
    "",
    "Nome: " + nomeInput.value,
    "Residência: " + tipoResidencia.value,
    "Rua: " + ruaInput.value,
    "N°: " + numeroResidencia.value.trim(),
    "Bairro: " + bairroInput.value,
    "Período: " + formatarData(inicio.value) + " a " + formatarData(fim.value),
    "Animais: " + animais.join(" e "),
    "Precisa de medicação: " + medicacaoSelect.value
];

        if (medicacaoSelect.value === "Sim") {
            linhas.push("Medicações: " + medicamentosInput.value.trim());
        }

        if (referenciaInput.value) {
            linhas.push("Ponto de referência: " + referenciaInput.value);
        }

        const observacoes = form.elements.obs.value.trim();

        if (observacoes) {
            linhas.push("Observações: " + observacoes);
        }

        const url = `https://wa.me/555491634288?text=${encodeURIComponent(linhas.join("\n"))}`;

        window.open(url, "_blank", "noopener");
    });

})();
