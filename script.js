
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    sendEmailVerification,
    signOut
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";


// =====================================================
// CONFIGURAÇÃO DO TEMA
// =====================================================

const themeToggle = document.getElementById("themeToggle");

function aplicarTema(tema) {

    const modoEscuro = tema === "escuro";

    document.body.classList.toggle("dark-mode", modoEscuro);

    if (themeToggle) {

        themeToggle.textContent = modoEscuro ? "☀️" : "🌙";

        themeToggle.setAttribute(
            "aria-label",
            modoEscuro ? "Ativar modo claro" : "Ativar modo escuro"
        );

        themeToggle.setAttribute(
            "title",
            modoEscuro ? "Ativar modo claro" : "Ativar modo escuro"
        );
    }
}

const temaSalvo = localStorage.getItem("temaFMS");

aplicarTema(temaSalvo === "escuro" ? "escuro" : "claro");


if (themeToggle) {

    themeToggle.addEventListener("click", function () {

        const modoEscuroAtivo =
            document.body.classList.contains("dark-mode");

        const novoTema = modoEscuroAtivo ? "claro" : "escuro";

        const rect = themeToggle.getBoundingClientRect();

        document.documentElement.style.setProperty(
            "--theme-x",
            `${rect.left + rect.width / 2}px`
        );

        document.documentElement.style.setProperty(
            "--theme-y",
            `${rect.top + rect.height / 2}px`
        );

        if (document.startViewTransition) {

            document.startViewTransition(() => {

                aplicarTema(novoTema);

                localStorage.setItem("temaFMS", novoTema);

            });

        } else {

            aplicarTema(novoTema);

            localStorage.setItem("temaFMS", novoTema);

        }

    });
}


// =============================================
// ANIMAÇÃO DE SCROLL — FMS
// =============================================

if (document.body.classList.contains("home-page")) {

    const seletores = [
        ".home-intro .intro-tag",
        ".home-intro h1",
        ".home-intro p",
        ".arquivo",
        ".home-about .section-tag",
        ".home-about h2",
        ".home-about p",
        ".benefit-card",
        ".home-contact h2",
        ".home-contact p",
        ".home-contact a",
        ".home-footer .footer-content",
        ".home-footer .footer-bottom"
    ];

    const elementos = document.querySelectorAll(seletores.join(","));

    const estilo = document.createElement("style");

    estilo.textContent = `
        .home-page .fms-edit-element {
            opacity: 0;
            filter: blur(7px);
            transform: translateY(25px);
            transition: none;
        }

        .home-page .fms-edit-element.fms-edit-visible {
            opacity: 1;
            filter: blur(0);
            transform: translateY(0);

            transition:
                opacity 0.9s ease,
                filter 0.9s ease,
                transform 1s cubic-bezier(0.16, 1, 0.3, 1);
        }
    `;

    document.head.appendChild(estilo);

    elementos.forEach(elemento => {
        elemento.classList.add("fms-edit-element");
    });

    const fila = [];
    let executando = false;

    function processarFila() {
        if (executando || fila.length === 0) return;

        executando = true;

        const elemento = fila.shift();

        elemento.classList.add("fms-edit-visible");

        setTimeout(() => {
            executando = false;
            processarFila();
        }, 700);
    }

    const observador = new IntersectionObserver((entradas) => {

        entradas
            .filter(entrada => entrada.isIntersecting)
            .sort((a, b) => {
                return a.boundingClientRect.top - b.boundingClientRect.top;
            })
            .forEach(entrada => {

                const elemento = entrada.target;

                if (elemento.dataset.fmsAnimado) return;

                elemento.dataset.fmsAnimado = "true";

                fila.push(elemento);

                observador.unobserve(elemento);
            });

        processarFila();

    }, {
        threshold: 0.05,
        rootMargin: "0px"
    });

    elementos.forEach(elemento => {
        observador.observe(elemento);
    });
}


// =====================================================
// CONFIGURAÇÃO DO FIREBASE
// =====================================================

const firebaseConfig = {

    apiKey: "AIzaSyBopxiFPU6mFFHK8zKDreSuEbztLqzsNG",
    authDomain: "fmsproject-be4d9.firebaseapp.com",
    projectId: "fmsproject-be4d9",
    storageBucket: "fmsproject-be4d9.firebasestorage.app",
    messagingSenderId: "718542193198",
    appId: "1:718542193198:web:cc67772292ad989f0cd5bf",
    measurementId: "G-TM21V866KJ"

};


// =====================================================
// AUTENTICAÇÃO
// =====================================================

const loginForm = document.getElementById("loginForm");


if (loginForm) {

    const app = initializeApp(firebaseConfig);

    const auth = getAuth(app);


    // Elementos HTML

    const mensagemLogin =
        document.getElementById("mensagemLogin");

    const botaoLogin =
        document.getElementById("botaoLogin");

    const alternarCadastro =
        document.getElementById("alternarCadastro");

    const tituloLogin =
        document.getElementById("tituloLogin");

    const subtituloLogin =
        document.getElementById("subtituloLogin");

    const grupoConfirmarSenha =
        document.getElementById("grupoConfirmarSenha");

    const confirmarSenha =
        document.getElementById("confirmarSenha");

    const opcoesLogin =
        document.getElementById("opcoesLogin");

    const esqueceuSenha =
        document.getElementById("esqueceuSenha");


    let modoCadastro = false;


    // Mostrar mensagens

    function mostrarMensagem(texto, tipo = "normal") {

        mensagemLogin.textContent = texto;

        if (tipo === "sucesso") {

            mensagemLogin.style.color = "#16a34a";

        } else if (tipo === "erro") {

            mensagemLogin.style.color = "#dc2626";

        } else {

            mensagemLogin.style.color =
                document.body.classList.contains("dark-mode")
                    ? "#a8bad0"
                    : "#64748b";

        }

        mensagemLogin.style.fontSize = "14px";
        mensagemLogin.style.fontWeight = "600";
        mensagemLogin.style.textAlign = "center";

    }


    // Alternar login e cadastro

    function alternarModo() {

        modoCadastro = !modoCadastro;

        loginForm.reset();

        mensagemLogin.textContent = "";

        grupoConfirmarSenha.hidden = !modoCadastro;

        confirmarSenha.required = modoCadastro;

        opcoesLogin.hidden = modoCadastro;


        if (modoCadastro) {

            tituloLogin.textContent = "Crie sua conta!";

            subtituloLogin.textContent =
                "Cadastre-se para acessar o repositório";

            botaoLogin.querySelector("span").textContent =
                "Criar minha conta";

            alternarCadastro.textContent =
                "Já tem uma conta? Faça login";

        } else {

            tituloLogin.textContent =
                "Entre com sua conta!";

            subtituloLogin.textContent =
                "Insira suas credenciais para acessar o painel";

            botaoLogin.querySelector("span").textContent =
                "Entrar no Sistema";

            alternarCadastro.textContent =
                "Não tem uma conta? Cadastre-se";

        }

    }


    alternarCadastro.addEventListener(
        "click",
        alternarModo
    );


    // Enviar formulário

    loginForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const email =
            document.getElementById("usuario").value.trim();

        const senha =
            document.getElementById("senha").value;


        if (!email || !senha) {

            mostrarMensagem(
                "Preencha todos os campos.",
                "erro"
            );

            return;

        }


        if (modoCadastro && senha !== confirmarSenha.value) {

            mostrarMensagem(
                "As senhas não são iguais.",
                "erro"
            );

            return;

        }


        if (modoCadastro && senha.length < 6) {

            mostrarMensagem(
                "A senha deve ter pelo menos 6 caracteres.",
                "erro"
            );

            return;

        }


        botaoLogin.disabled = true;

        alternarCadastro.disabled = true;


        mostrarMensagem(
            modoCadastro
                ? "Criando sua conta..."
                : "Verificando seus dados..."
        );


        try {

            if (modoCadastro) {

                const userCredential =
                    await createUserWithEmailAndPassword(
                        auth,
                        email,
                        senha
                    );

                const user = userCredential.user;


                await sendEmailVerification(user, {

                    url: new URL(
                        "index.html",
                        window.location.href
                    ).href

                });


                await signOut(auth);


                mostrarMensagem(
                    "Cadastro realizado! Confira seu e-mail para confirmar sua conta antes de entrar.",
                    "sucesso"
                );


            } else {

                const userCredential =
                    await signInWithEmailAndPassword(
                        auth,
                        email,
                        senha
                    );

                const user = userCredential.user;


                if (!user.emailVerified) {

                    await signOut(auth);

                    mostrarMensagem(
                        "Confirme seu e-mail antes de acessar o sistema. Verifique sua caixa de entrada.",
                        "erro"
                    );

                    return;

                }


                mostrarMensagem(
                    "Login realizado com sucesso!",
                    "sucesso"
                );


                setTimeout(() => {

                    window.location.href = "index.html";

                }, 700);

            }


        } catch (error) {

            console.error(
                "Erro de autenticação:",
                error
            );


            let mensagem = modoCadastro
                ? "Não foi possível criar a conta. Verifique os dados."
                : "E-mail ou senha incorretos. Confira seus dados.";


            if (error.code === "auth/email-already-in-use") {

                mensagem = "Este e-mail já possui uma conta.";

            } else if (error.code === "auth/weak-password") {

                mensagem = "A senha deve ter pelo menos 6 caracteres.";

            } else if (error.code === "auth/invalid-email") {

                mensagem = "Verifique se o e-mail foi digitado corretamente.";

            } else if (
                error.code === "auth/invalid-credential" ||
                error.code === "auth/wrong-password" ||
                error.code === "auth/user-not-found"
            ) {

                mensagem = "E-mail ou senha incorretos.";

            } else if (error.code === "auth/too-many-requests") {

                mensagem = "Muitas tentativas. Aguarde um pouco e tente novamente.";

            } else if (error.code === "auth/network-request-failed") {

                mensagem = "Erro de conexão. Verifique sua internet.";

            } else if (error.code === "auth/operation-not-allowed") {

                mensagem = "O cadastro por e-mail e senha não está habilitado no Firebase.";

            } else if (error.code === "auth/unauthorized-continue-uri") {

                mensagem = "O domínio do site não está autorizado nas configurações do Firebase.";

            }


            mostrarMensagem(mensagem, "erro");


        } finally {

            botaoLogin.disabled = false;

            alternarCadastro.disabled = false;

        }

    });


    // Recuperação de senha

    esqueceuSenha.addEventListener("click", function(event) {

        event.preventDefault();

        mostrarMensagem(
            "A recuperação de senha será disponibilizada em breve.",
            "normal"
        );

    });

}


// ==================================================
// FMS — SCROLLBAR DIMENSIONAL INTERATIVA
// ==================================================

(() => {
    const scrollbar = document.createElement("div");
    scrollbar.className = "fms-dimension-scroll dimension-1";

    scrollbar.innerHTML = `
        <div class="fms-dimension-track">
            <div class="fms-dimension-thumb">
                <div class="fms-dimension-core"></div>
            </div>
        </div>
        <div class="fms-dimension-label">DIMENSÃO 01</div>
    `;

    document.body.appendChild(scrollbar);

    const track = scrollbar.querySelector(".fms-dimension-track");
    const thumb = scrollbar.querySelector(".fms-dimension-thumb");
    const label = scrollbar.querySelector(".fms-dimension-label");

    let arrastando = false;

    function atualizarDimensao() {
        const alturaTotal = document.documentElement.scrollHeight;
        const alturaTela = window.innerHeight;
        const maxScroll = alturaTotal - alturaTela;

        const progresso = maxScroll > 0
            ? window.scrollY / maxScroll
            : 0;

        const porcentagem = Math.min(100, Math.max(0, progresso * 100));

        const alturaTrilha = track.clientHeight;
        const alturaThumb = thumb.offsetHeight;
        const posicao = (alturaTrilha - alturaThumb) * progresso;

        thumb.style.top = `${posicao}px`;

        let dimensao = 1;

        if (porcentagem >= 80) dimensao = 5;
        else if (porcentagem >= 60) dimensao = 4;
        else if (porcentagem >= 40) dimensao = 3;
        else if (porcentagem >= 20) dimensao = 2;

        scrollbar.className =
            `fms-dimension-scroll dimension-${dimensao} active`;

        label.textContent = `DIMENSÃO 0${dimensao}`;
    }

    function irParaPosicao(event) {
        const rect = track.getBoundingClientRect();
        const altura = rect.height - thumb.offsetHeight;

        const posicao = Math.max(
            0,
            Math.min(altura, event.clientY - rect.top - thumb.offsetHeight / 2)
        );

        const progresso = altura > 0 ? posicao / altura : 0;

        const maxScroll =
            document.documentElement.scrollHeight - window.innerHeight;

        window.scrollTo({
            top: progresso * maxScroll,
            behavior: "instant"
        });
    }

    thumb.addEventListener("pointerdown", event => {
        arrastando = true;
        thumb.setPointerCapture(event.pointerId);
        event.preventDefault();
    });

    thumb.addEventListener("pointermove", event => {
        if (arrastando) {
            irParaPosicao(event);
        }
    });

    thumb.addEventListener("pointerup", () => {
        arrastando = false;
    });

    thumb.addEventListener("pointercancel", () => {
        arrastando = false;
    });

    track.addEventListener("pointerdown", event => {
        if (event.target === thumb || thumb.contains(event.target)) return;
        irParaPosicao(event);
    });

    window.addEventListener("scroll", atualizarDimensao, {
        passive: true
    });

    window.addEventListener("resize", atualizarDimensao);

    atualizarDimensao();
})();

