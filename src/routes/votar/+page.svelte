<script>
    import { db } from '$lib/firebase.js';
    import { ref, runTransaction } from 'firebase/database';

    // Variável para mostrar uma mensagem rápida na tela quando votarem
    let votoRegistrado = $state(false);

    // Função que manda o voto para a nuvem de forma segura
    /**
     * @param {string} lado
     */
    function enviarVoto(lado) {
        const termometroRef = ref(db, 'termometro');
        
        // runTransaction garante que os votos não "batam cabeça" se 30 alunos clicarem no mesmo milissegundo
        runTransaction(termometroRef, (valorAtual) => {
            if (valorAtual === null) return 50; // Se o banco estiver vazio, começa no meio
            
            // Define o peso do clique (Acusação sobe 5, Defesa desce 5)
            let novoValor = lado === 'acusacao' ? valorAtual + 5 : valorAtual - 5;
            
            // Trava para não passar de 100% ou descer de 0%
            if (novoValor > 100) return 100;
            if (novoValor < 0) return 0;
            return novoValor;
        });

        // Efeito visual rápido para o aluno saber que o clique funcionou
        votoRegistrado = true;
        setTimeout(() => votoRegistrado = false, 500);
    }
</script>

<div class="tela-mobile">
    <h2>Qual lado tem o melhor argumento?</h2>
    <p>Seu voto mexe o termômetro do telão ao vivo!</p>

    <div class="botoes-mobile">
        <button class="btn-gigante acusacao" onclick={() => enviarVoto('acusacao')}>
            🔥 ACUSAÇÃO
        </button>

        <button class="btn-gigante defesa" onclick={() => enviarVoto('defesa')}>
            🧊 DEFESA
        </button>
    </div>

    {#if votoRegistrado}
        <div class="alerta-voto">Voto enviado para o telão! ⚖️</div>
    {/if}
</div>

<style>
    /* Estilos focados 100% no ecrã do telemóvel */
    :global(body) { background-color: #0d1117; color: white; font-family: sans-serif; margin: 0; }
    
    .tela-mobile { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; padding: 20px; text-align: center; }
    h2 { color: #d4af37; margin-bottom: 5px; }
    p { color: #8b949e; font-size: 14px; margin-bottom: 40px; }

    .botoes-mobile { display: flex; flex-direction: column; gap: 20px; width: 100%; max-width: 400px; }

    .btn-gigante { width: 100%; height: 120px; border-radius: 15px; font-size: 24px; font-weight: bold; cursor: pointer; border: none; text-shadow: 1px 1px 3px rgba(0,0,0,0.5); transition: 0.1s transform; }
    .btn-gigante:active { transform: scale(0.95); } /* Dá um "soquinho" quando clica */
    
    .acusacao { background: linear-gradient(135deg, #ff7b72, #e34c26); color: white; border: 3px solid #ff7b72; }
    .defesa { background: linear-gradient(135deg, #79c0ff, #005cc5); color: white; border: 3px solid #79c0ff; }

    .alerta-voto { margin-top: 30px; background: #238636; padding: 10px 20px; border-radius: 20px; font-weight: bold; animation: subir 0.3s ease-out; }
    
    @keyframes subir {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
</style>