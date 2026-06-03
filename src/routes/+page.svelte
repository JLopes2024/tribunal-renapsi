<script>
    import { provasAcusacao, provasDefesa } from '$lib/bancoDeProvas.js';
    import './style.css'; // <-- Esta linha puxa a maquiagem toda para a nossa página!

    let displayConteudo = $state(`<h2 style="color: #555; text-align: center; margin-top: 40%;">AGUARDANDO APRESENTAÇÃO...</h2>`);
    let nivelTermometro = $state(50); 

    /**
     * @param {string} conteudo
     */
    function projetarProva(conteudo) {
        displayConteudo = conteudo;
    }

    function abrirVotacao() {
        displayConteudo = `
            <h3 class="prova-titulo" style="text-align: center; font-size: 30px; color: #d4af37; border-color: #d4af37;">O VEREDITO</h3>
            <div style="text-align: center;">
                <p class="prova-texto" style="margin-bottom: 20px; border-left-color: #d4af37;">Jurados, acedam ao sistema de votação e emitam a sentença final.</p>
                <div style="padding: 20px; background: white; display: inline-block; border-radius: 10px;">
                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=https://forms.google.com" alt="QR Code Votação" class="prova-imagem">
                </div>
                <p style="margin-top: 15px; color: #8b949e;">Faça a leitura com a câmara do telemóvel</p>
            </div>
        `;
    }

    /**
     * @param {{ key: string; }} event
     */
    function handleKeydown(event) {
        if (event.key === 'ArrowUp') {
            nivelTermometro = Math.min(100, nivelTermometro + 5);
        } else if (event.key === 'ArrowDown') {
            nivelTermometro = Math.max(0, nivelTermometro - 5);
        }
    }
</script>

<svelte:window onkeydown={handleKeydown} />

<header class="header-tribunal">
    <h1>⚖️ SUPREMA CORTE DA APRENDIZAGEM</h1>
    <p>Caso 01: Direitos Trabalhistas vs. Deveres do Jovem</p>
</header>

<div class="hub-container">
    <aside class="painel-provas">
        <h2>📁 Inventários de Provas</h2>
        <p class="instrucao">Selecione o documento para projetar:</p>
        
        <div class="bloco-provas">
            <h3 class="titulo-lado acusacao-cor">Munição da Acusação</h3>
            <div class="botoes-provas">
                {#each provasAcusacao as prova}
                    <button class="btn-prova btn-acusacao" onclick={() => projetarProva(prova.conteudoHTML)}>
                        {prova.titulo}
                    </button>
                {/each}
            </div>
        </div>

        <hr class="divisor">

        <div class="bloco-provas">
            <h3 class="titulo-lado defesa-cor">Munição da Defesa</h3>
            <div class="botoes-provas">
                {#each provasDefesa as prova}
                    <button class="btn-prova btn-defesa" onclick={() => projetarProva(prova.conteudoHTML)}>
                        {prova.titulo}
                    </button>
                {/each}
            </div>
        </div>
        
        <div style="flex-grow: 1;"></div>
        <button class="btn-votacao" onclick={abrirVotacao}>🗳️ Iniciar Votação do Júri</button>
    </aside>

    <main class="tela-principal">
        <div class="display-conteudo">
            {@html displayConteudo}
        </div>
    </main>

    <aside class="painel-termometro">
        <h2>🔥 Termômetro</h2>
        <p class="instrucao">(Utilize as setas ⬆️ e ⬇️ do teclado)</p>
        
        <div class="medidor-container">
            <span class="label-topo">ACUSAÇÃO</span>
            <div class="barra-fundo">
                <div class="barra-nivel" style="height: {nivelTermometro}%"></div>
            </div>
            <span class="label-base">DEFESA</span>
        </div>
        <p class="porcentagem">{nivelTermometro}%</p>
    </aside>
</div>