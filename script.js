
document.addEventListener("DOMContentLoaded", function () {

    const botaoLogin = document.querySelector(".botao-login");
    const pesquisa = document.getElementById("pesquisa");
    const botaoPesquisar = document.getElementById("botao-pesquisar");
    const resultado = document.getElementById("resultado-pesquisa");
    const categorias = document.querySelectorAll(".categoria");

    const nomesCategorias = {
        restaurantes: "Restaurantes",
        hoteis: "Hotéis",
        passeios: "Passeios",
        veterinarios: "Veterinários",
        petshops: "Pet Shops",
        convenios: "Convênios"
    };

    // A janela de acesso demonstrativo é configurada no módulo integrado abaixo.

    function buscar() {
        const texto = pesquisa.value.trim().toLowerCase();

        categorias.forEach(function (categoria) {
            const nome = categoria.querySelector("h3")
                .textContent.toLowerCase();

            const corresponde = nome.includes(texto);

            categoria.style.display = corresponde ? "" : "none";
            categoria.classList.remove("ativa");
        });

        resultado.textContent = texto
            ? "Categorias correspondentes à sua pesquisa:"
            : "";
    }

    botaoPesquisar.addEventListener("click", buscar);

    pesquisa.addEventListener("keydown", function (evento) {
        if (evento.key === "Enter") {
            buscar();
        }
    });

    categorias.forEach(function (categoria) {
        categoria.addEventListener("click", function () {

            categorias.forEach(function (item) {
                item.classList.remove("ativa");
            });

            categoria.classList.add("ativa");

            const tipo = categoria.dataset.categoria;

            resultado.textContent =
                "Categoria selecionada: " + nomesCategorias[tipo];

        });
    });

});

/* PESQUISA DO CATÁLOGO PETLAR */

document.addEventListener("DOMContentLoaded", function () {

    const campoBusca = document.getElementById(
        "buscar-estabelecimento"
    );

    const filtroCategoria = document.getElementById(
        "filtro-categoria"
    );

    const estabelecimentos = document.querySelectorAll(
        ".card-estabelecimento"
    );

    const mensagem = document.getElementById(
        "mensagem-sem-resultados"
    );

    function filtrarEstabelecimentos() {

        const texto = campoBusca.value
            .trim()
            .toLowerCase();

        const categoria = filtroCategoria.value;

        let encontrados = 0;

        estabelecimentos.forEach(function (card) {

            const nome = card.querySelector("h3")
                .textContent.toLowerCase();

            const conteudo = card.textContent.toLowerCase();

            const categoriaCard = card.dataset.categoria;

            const correspondeTexto =
                nome.includes(texto) ||
                conteudo.includes(texto);

            const correspondeCategoria =
                categoria === "todos" ||
                categoriaCard === categoria;

            const mostrar =
                correspondeTexto && correspondeCategoria;

            card.style.display = mostrar ? "" : "none";

            if (mostrar) {
                encontrados++;
            }

        });

        mensagem.hidden = encontrados > 0;
    }

    campoBusca.addEventListener(
        "input",
        filtrarEstabelecimentos
    );

    filtroCategoria.addEventListener(
        "change",
        filtrarEstabelecimentos
    );

});


/* DETALHES E FAVORITOS PETLAR */

document.addEventListener("DOMContentLoaded", function () {

    const dados = {
        "Café Jardim Pet": {
            categoria: "Cafeteria pet-friendly",
            descricao: "Um ambiente acolhedor para aproveitar um café acompanhado do seu pet.",
            regras: "Área externa preparada para animais. Recomenda-se o uso de guia.",
            imagem: "fotos-petlar/cafe.png"
        },

        "Hotel Patinhas": {
            categoria: "Hospedagem pet-friendly",
            descricao: "Hospedagem pensada para famílias que viajam com seus animais.",
            regras: "Aceita animais mediante consulta às condições de hospedagem.",
            imagem: "fotos-petlar/hotel.png"
        },

        "Clínica Vida Pet": {
            categoria: "Clínica veterinária",
            descricao: "Atendimento veterinário e acompanhamento da saúde dos animais.",
            regras: "Serviços e horários sujeitos a agendamento.",
            imagem: "fotos-petlar/clinica.png"
        },

        "Mundo das Patinhas": {
            categoria: "Pet Shop",
            descricao: "Loja de produtos, acessórios e cuidados para cães e gatos.",
            regras: "Consulte a disponibilidade dos serviços de banho e cuidados.",
            imagem: "fotos-petlar/petshop.png"
        }
    };

    const modal = document.getElementById(
        "modal-estabelecimento"
    );

    const botaoFechar = document.getElementById(
        "fechar-modal"
    );

    const botaoModalFavorito = document.getElementById(
        "modal-favorito"
    );

    let estabelecimentoAtual = null;

    let favoritos = [];

    try {
        const salvos = JSON.parse(
            localStorage.getItem("petlar-favoritos") || "[]"
        );

        favoritos = Array.isArray(salvos) ? salvos : [];
    } catch (erro) {
        favoritos = [];
    }

    function salvarFavoritos() {
        try {
            localStorage.setItem(
                "petlar-favoritos",
                JSON.stringify(favoritos)
            );
        } catch (erro) {
            console.warn("Não foi possível salvar favoritos.");
        }
    }

    function atualizarBotoes() {

        document.querySelectorAll(".card-estabelecimento")
            .forEach(function (card) {

                const nome = card.querySelector("h3")
                    .textContent.trim();

                const botao = card.querySelector(
                    ".botao-favorito"
                );

                if (!botao) return;

                const ativo = favoritos.includes(nome);

                botao.classList.toggle("ativo", ativo);

                botao.textContent = ativo
                    ? "♥ Favoritado"
                    : "♡ Favoritar";

                botao.setAttribute(
                    "aria-pressed",
                    String(ativo)
                );
            });

        if (estabelecimentoAtual) {
            const ativo = favoritos.includes(
                estabelecimentoAtual
            );

            botaoModalFavorito.classList.toggle(
                "ativo",
                ativo
            );

            botaoModalFavorito.textContent = ativo
                ? "♥ Favoritado"
                : "♡ Favoritar";

            botaoModalFavorito.setAttribute(
                "aria-pressed",
                String(ativo)
            );
        }
    }

    function alternarFavorito(nome) {

        if (favoritos.includes(nome)) {
            favoritos = favoritos.filter(
                item => item !== nome
            );
        } else {
            favoritos.push(nome);
        }

        salvarFavoritos();
        atualizarBotoes();
    }

    document.querySelectorAll(".card-estabelecimento")
        .forEach(function (card) {

            const nome = card.querySelector("h3")
                .textContent.trim();

            const botaoDetalhes = card.querySelector(
                ".botao-detalhes"
            );

            const botaoFavorito = card.querySelector(
                ".botao-favorito"
            );

            botaoDetalhes.addEventListener(
                "click",
                function () {

                    const info = dados[nome];

                    if (!info) return;

                    estabelecimentoAtual = nome;

                    document.getElementById(
                        "modal-nome"
                    ).textContent = nome;

                    document.getElementById(
                        "modal-categoria"
                    ).textContent = info.categoria;

                    document.getElementById(
                        "modal-descricao"
                    ).textContent = info.descricao;

                    document.getElementById(
                        "modal-regras"
                    ).textContent = info.regras;

                    const paragrafos = card.querySelectorAll(
                        ".card-conteudo p"
                    );

                    document.getElementById(
                        "modal-localizacao"
                    ).textContent = paragrafos[0]?.textContent || "";

                    document.getElementById(
                        "modal-avaliacao"
                    ).textContent = paragrafos[1]?.textContent || "";

                    const imagem = document.getElementById(
                        "modal-imagem"
                    );

                    imagem.src = info.imagem;
                    imagem.alt = "Foto de " + nome;

                    modal.hidden = false;

                    document.body.style.overflow = "hidden";

                    atualizarBotoes();
                    botaoFechar.focus();
                }
            );

            if (botaoFavorito) {
                botaoFavorito.addEventListener(
                    "click",
                    function () {
                        alternarFavorito(nome);
                    }
                );
            }
        });

    botaoModalFavorito.addEventListener(
        "click",
        function () {
            if (estabelecimentoAtual) {
                alternarFavorito(estabelecimentoAtual);
            }
        }
    );

    function fecharModal() {
        modal.hidden = true;
        document.body.style.overflow = "";
        estabelecimentoAtual = null;
    }

    botaoFechar.addEventListener(
        "click",
        fecharModal
    );

    modal.addEventListener("click", function (evento) {
        if (evento.target === modal) {
            fecharModal();
        }
    });

    document.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape" && !modal.hidden) {
            fecharModal();
        }
    });

    atualizarBotoes();

});

/* CADASTRO DE PETS */

document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("form-pet");
    const campoFoto = document.getElementById("pet-foto");
    const listaPets = document.getElementById("lista-pets");
    const mensagemVazia = document.getElementById("sem-pets");

    let pets = [];

    try {
        const dadosSalvos = JSON.parse(
            localStorage.getItem("petlar-pets") || "[]"
        );

        pets = Array.isArray(dadosSalvos) ? dadosSalvos : [];
    } catch (erro) {
        pets = [];
    }

    function salvarPets() {
        try {
            localStorage.setItem(
                "petlar-pets",
                JSON.stringify(pets)
            );
        } catch (erro) {
            alert("Não foi possível salvar os dados neste navegador.");
        }
    }

    function mostrarPets() {

        listaPets.innerHTML = "";

        mensagemVazia.hidden = pets.length > 0;

        pets.forEach(function (pet) {

            const card = document.createElement("div");
            card.className = "card-pet";

            
const avatar = document.createElement("span");
avatar.className = "pet-avatar";

if (pet.foto) {
    const imagem = document.createElement("img");
    imagem.src = pet.foto;
    imagem.alt = "Foto de " + pet.nome;
    imagem.className = "foto-perfil-pet";
    avatar.appendChild(imagem);
} else {
    avatar.textContent =
        pet.especie === "Cachorro" ? "🐶" :
        pet.especie === "Gato" ? "🐱" : "🐾";
}

            const info = document.createElement("div");
            info.className = "pet-info";

            const nome = document.createElement("h4");
            nome.textContent = pet.nome;

            const especie = document.createElement("p");
            especie.textContent =
                pet.especie + (pet.raca ? " · " + pet.raca : "");

            const idade = document.createElement("p");
            idade.textContent =
                pet.idade + (pet.idade === 1 ? " ano" : " anos");

            info.append(nome, especie, idade);

            const excluir = document.createElement("button");
           
const editar = document.createElement("button");
editar.className = "botao-editar-pet";
editar.type = "button";
editar.textContent = "Editar";

editar.addEventListener("click", function () {

    const novoNome = prompt("Nome do pet:", pet.nome);

    if (novoNome === null) return;

    const nomeLimpo = novoNome.trim();

    if (!nomeLimpo || nomeLimpo.length > 60) {
        alert("Digite um nome válido de até 60 caracteres.");
        return;
    }

    const novaRaca = prompt("Raça do pet:", pet.raca || "");

    if (novaRaca === null) return;

    if (novaRaca.length > 60) {
        alert("A raça deve ter até 60 caracteres.");
        return;
    }

    const novaIdade = prompt("Idade do pet:", pet.idade);

    if (novaIdade === null) return;

    const idadeLimpa = novaIdade.trim();
    const idadeNumero = Number(idadeLimpa);

    if (
        idadeLimpa === "" ||
        !Number.isInteger(idadeNumero) ||
        idadeNumero < 0 ||
        idadeNumero > 100
    ) {
        alert("Digite uma idade válida entre 0 e 100.");
        return;
    }

    pet.nome = nomeLimpo;
    pet.raca = novaRaca.trim();
    pet.idade = idadeNumero;

    salvarPets();
    mostrarPets();

});

            excluir.className = "botao-excluir-pet";
            excluir.type = "button";
            excluir.textContent = "Excluir";
            excluir.setAttribute(
                "aria-label",
                "Excluir " + pet.nome
            );

            excluir.addEventListener("click", function () {

                if (confirm("Deseja excluir " + pet.nome + "?")) {
                    pets = pets.filter(item => item.id !== pet.id);
                    salvarPets();
                    mostrarPets();
                }

            });

            card.append(avatar, info, editar, excluir);
            listaPets.appendChild(card);

        });
    }

formulario.addEventListener("submit", async function (evento) {
        evento.preventDefault();

        const nome = document.getElementById("pet-nome")
            .value.trim();

        const especie = document.getElementById("pet-especie")
            .value;

        const raca = document.getElementById("pet-raca")
            .value.trim();

        const idade = Number(
            document.getElementById("pet-idade").value
        );

        if (
            !nome ||
            !["Cachorro", "Gato", "Outro"].includes(especie) ||
            !Number.isInteger(idade) ||
            idade < 0 ||
            idade > 100
        ) {
            alert("Confira os dados do pet.");
            return;
        }

let foto = "";

const arquivo = campoFoto.files[0];

if (arquivo) {
    const tiposPermitidos = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (!tiposPermitidos.includes(arquivo.type)) {
        alert("Escolha uma foto JPG, PNG ou WebP.");
        return;
    }

    if (arquivo.size > 2 * 1024 * 1024) {
        alert("A foto deve ter no máximo 2 MB.");
        return;
    }

    foto = await new Promise(function (resolve, reject) {
        const leitor = new FileReader();

        leitor.onload = function () {
            resolve(leitor.result);
        };

        leitor.onerror = reject;
        leitor.readAsDataURL(arquivo);
    });
}

        const novoPet = {
            id: Date.now().toString() + "-" +
                Math.random().toString(36).slice(2),
            nome: nome,
            especie: especie,
            raca: raca,
            idade: idade,
            foto: foto
        };

        pets.push(novoPet);

        salvarPets();
        mostrarPets();

        formulario.reset();

    });

    mostrarPets();

});






/* ===== MÓDULOS DE DEMONSTRAÇÃO INTEGRADOS: PETSYNC, PASSAPORTE, LOJA E ACESSO ===== */
document.addEventListener("DOMContentLoaded", function () {
    "use strict";
    const $ = id => document.getElementById(id);
    function ler(chave, fallback) {
        try { const v = JSON.parse(localStorage.getItem(chave)); return v === null ? fallback : v; }
        catch (_) { return fallback; }
    }
    function salvar(chave, valor) {
        try { localStorage.setItem(chave, JSON.stringify(valor)); return true; }
        catch (_) { alert("O armazenamento do navegador está cheio. Experimente usar imagens menores."); return false; }
    }
    function el(tag, classe, texto) { const e=document.createElement(tag); if(classe)e.className=classe; if(texto!==undefined)e.textContent=texto; return e; }
    function dataBR(s) { if(!s)return ""; const [a,m,d]=s.split("-"); return d+"/"+m+"/"+a; }
    const moeda = n => Number(n).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});

    // PetSync: compartilha a chave e os IDs do cadastro já existente.
    const seletor=$('petsync-pet');
    let petSelecionado='';
    function pets(){ const v=ler('petlar-pets',[]);return Array.isArray(v)?v:[]; }
    function dadosPet(){ const all=ler('petlar-petsync',{}); return all && typeof all==='object' && !Array.isArray(all)?all:{}; }
    function atual(){ const all=dadosPet();return all[petSelecionado]||{vacinas:[],lembretes:[],humor:''}; }
    function mudarDados(fn){ const all=dadosPet(); const dado=atual();fn(dado);all[petSelecionado]=dado;salvar('petlar-petsync',all);renderSync(); }
    function atualizarSeletor(){
        const ps=pets();const anterior=petSelecionado;
        seletor.replaceChildren(new Option('Selecione um pet cadastrado',''));
        ps.forEach(p=>seletor.add(new Option(p.nome,p.id)));
        petSelecionado=ps.some(p=>p.id===anterior)?anterior:(ps[0]?.id||'');
        seletor.value=petSelecionado;renderSync();
    }
    function renderLista(id,itens,fn){const area=$(id);area.replaceChildren();if(!itens?.length){area.append(el('p','nota-demo','Nenhum registro ainda.'));return;}
      itens.forEach((item,i)=>{const linha=el('div','petsync-registro registro-linha');const texto=el('span','',item.nome||item.descricao);texto.append(el('small','registro-data',' · '+dataBR(item.data)));const excluir=el('button','btn-mini','Excluir');excluir.type='button';excluir.addEventListener('click',()=>{mudarDados(d=>{fn(d).splice(i,1);});});linha.append(texto,excluir);area.append(linha);});
    }
    function renderSync(){
      const p=pets().find(x=>x.id===petSelecionado);const area=$('petsync-perfil');area.replaceChildren();
      document.querySelectorAll('#petsync .petsync-card input, #petsync .petsync-card button').forEach(e=>e.disabled=!p);
      if(!p){area.append(el('p','nota-demo','Cadastre um pet em “Meus Pets” para usar o painel.'));$('lista-vacinas').replaceChildren();$('lista-lembretes').replaceChildren();$('petsync-humor-atual').textContent='Selecione um pet.';$('petsync-qr').replaceChildren();return;}
      const card=el('div','petsync-perfil-card');if(p.foto){const img=el('img');img.src=p.foto;img.alt='Foto de '+p.nome;card.append(img);}else{card.append(el('span','pet-avatar',p.especie==='Cachorro'?'🐶':p.especie==='Gato'?'🐱':'🐾'));}
      const info=el('div');info.append(el('h4','',p.nome),el('p','',p.especie+(p.raca?' · '+p.raca:'')));card.append(info);area.append(card);
      const d=atual();renderLista('lista-vacinas',d.vacinas||[],x=>x.vacinas);renderLista('lista-lembretes',d.lembretes||[],x=>x.lembretes);
      $('petsync-humor-atual').textContent=d.humor?'Último registro: '+d.humor:'Nenhum humor registrado.';
      document.querySelectorAll('[data-humor]').forEach(b=>b.classList.toggle('ativo',b.dataset.humor===d.humor));
      const qr=$('petsync-qr');qr.replaceChildren();const simb=el('div','qr-simbolo','▦');qr.append(simb,el('span','','Identificação ilustrativa de '+p.nome));
    }
    seletor.addEventListener('change',()=>{petSelecionado=seletor.value;renderSync();});
    $('form-vacina').addEventListener('submit',e=>{e.preventDefault();if(!petSelecionado)return;const nome=$('vacina-nome').value.trim(),data=$('vacina-data').value;if(!nome||!data)return;mudarDados(d=>{d.vacinas ||= [];d.vacinas.push({nome,data});});e.target.reset();});
    $('form-lembrete').addEventListener('submit',e=>{e.preventDefault();if(!petSelecionado)return;const descricao=$('lembrete-descricao').value.trim(),data=$('lembrete-data').value;if(!descricao||!data)return;mudarDados(d=>{d.lembretes ||= [];d.lembretes.push({descricao,data});});e.target.reset();});
    document.querySelectorAll('[data-humor]').forEach(b=>b.addEventListener('click',()=>{if(petSelecionado)mudarDados(d=>{d.humor=b.dataset.humor;});}));
    // A lista de pets é renderizada por outro listener; atualizamos após o cadastro e na volta ao painel.
    $('form-pet').addEventListener('submit',()=>setTimeout(atualizarSeletor,200));
    $('lista-pets').addEventListener('click',()=>setTimeout(atualizarSeletor,100));
    document.querySelector('a[href="#petsync"]').addEventListener('click',atualizarSeletor);
    atualizarSeletor();

    // Passaporte Pet: pontuação inteiramente demonstrativa.
    const premios=[{id:'petisco',nome:'Kit de petiscos',pontos:150,icone:'🦴'},{id:'banho',nome:'Voucher de banho',pontos:300,icone:'🛁'},{id:'desconto',nome:'Cupom de 15% na Store',pontos:500,icone:'🎁'}];
    function pass(){const p=ler('petlar-passaporte',{pontos:0,historico:[]});return p&&typeof p==='object'?p:{pontos:0,historico:[]};}
    function renderPass(){const p=pass();$('passaporte-pontos').textContent=p.pontos;const nivel=p.pontos>=500?'Embaixador':p.pontos>=200?'Aventureiro':'Explorador';$('passaporte-nivel').textContent='Nível: '+nivel;$('passaporte-barra').style.width=Math.min(100,p.pontos/500*100)+'%';
      const lista=$('lista-recompensas');lista.replaceChildren();premios.forEach(pr=>{const card=el('div','recompensa-card');card.append(el('div','recompensa-icone',pr.icone),el('h4','',pr.nome),el('p','',pr.pontos+' pontos'));const b=el('button','btn-verde',p.pontos>=pr.pontos?'Resgatar':'Pontos insuficientes');b.type='button';b.disabled=p.pontos<pr.pontos;b.addEventListener('click',()=>{const atual=pass();if(atual.pontos<pr.pontos)return;atual.pontos-=pr.pontos;atual.historico.unshift('Resgate: '+pr.nome+' (-'+pr.pontos+' pontos)');salvar('petlar-passaporte',atual);renderPass();alert('Resgate demonstrativo realizado!');});card.append(b);lista.append(card);});
      const hist=$('historico-passaporte');hist.replaceChildren();(p.historico||[]).slice(0,5).forEach(t=>hist.append(el('p','historico-item',t)));if(!(p.historico||[]).length)hist.append(el('p','nota-demo','Nenhuma atividade registrada.'));
    }
    $('ganhar-pontos').addEventListener('click',()=>{const p=pass();p.pontos+=50;p.historico ||= [];p.historico.unshift('Visita simulada a parceiro (+50 pontos)');salvar('petlar-passaporte',p);renderPass();});renderPass();

    // Store: produtos e preços ilustrativos para o trabalho acadêmico.
    const produtos=[
      {id:'bolinha',nome:'Bolinha divertida',cat:'brinquedos',preco:24.90,emoji:'🎾',desc:'Brinquedo para gastar energia.'},
      {id:'pelucia',nome:'Pelúcia de patinha',cat:'brinquedos',preco:39.90,emoji:'🧸',desc:'Companhia macia para brincar.'},
      {id:'guia',nome:'Guia de passeio',cat:'acessorios',preco:49.90,emoji:'🦮',desc:'Mais conforto nos passeios.'},
      {id:'bandana',nome:'Bandana PetLar',cat:'acessorios',preco:29.90,emoji:'💚',desc:'Estilo para o seu melhor amigo.'},
      {id:'escova',nome:'Escova de cuidados',cat:'cuidados',preco:34.90,emoji:'🪮',desc:'Carinho na rotina de higiene.'},
      {id:'shampoo',nome:'Shampoo suave',cat:'cuidados',preco:42.90,emoji:'🫧',desc:'Cuidados com a pelagem.'}
    ];
    let filtro='todos';
    function carrinho(){const v=ler('petlar-carrinho',{});return v&&typeof v==='object'?v:{};}
    function renderProdutos(){const area=$('produtos-loja');area.replaceChildren();produtos.filter(p=>filtro==='todos'||p.cat===filtro).forEach(p=>{const card=el('article','produto-card');card.append(el('div','produto-imagem',p.emoji),el('span','eyebrow',p.cat),el('h3','',p.nome),el('p','',p.desc),el('strong','produto-preco',moeda(p.preco)));const b=el('button','btn-verde','Adicionar ao carrinho');b.type='button';b.addEventListener('click',()=>{const c=carrinho();c[p.id]=(c[p.id]||0)+1;salvar('petlar-carrinho',c);renderCarrinho();b.textContent='✓ Adicionado';setTimeout(()=>b.textContent='Adicionar ao carrinho',900);});card.append(b);area.append(card);});}
    function renderCarrinho(){const c=carrinho();const totalQtd=Object.values(c).reduce((a,b)=>a+Number(b),0);$('carrinho-contador').textContent=totalQtd;const area=$('carrinho-itens');area.replaceChildren();let total=0;produtos.forEach(p=>{const qtd=Number(c[p.id]||0);if(!qtd)return;total+=p.preco*qtd;const linha=el('div','carrinho-item');linha.append(el('span','',p.emoji+' '+p.nome+' × '+qtd),el('strong','',moeda(p.preco*qtd)));const rem=el('button','btn-mini','−');rem.type='button';rem.setAttribute('aria-label','Remover uma unidade de '+p.nome);rem.addEventListener('click',()=>{const v=carrinho();v[p.id]--;if(v[p.id]<=0)delete v[p.id];salvar('petlar-carrinho',v);renderCarrinho();});linha.append(rem);area.append(linha);});if(!totalQtd)area.append(el('p','nota-demo','Seu carrinho está vazio.'));$('carrinho-total').textContent=moeda(total);$('finalizar-pedido').disabled=!totalQtd;}
    document.querySelectorAll('[data-filtro-loja]').forEach(b=>b.addEventListener('click',()=>{filtro=b.dataset.filtroLoja;document.querySelectorAll('[data-filtro-loja]').forEach(x=>x.classList.toggle('ativo',x===b));renderProdutos();}));
    $('abrir-carrinho').addEventListener('click',()=>{$('carrinho-painel').hidden=false;$('carrinho-painel').scrollIntoView({behavior:'smooth',block:'nearest'});});
    $('fechar-carrinho').addEventListener('click',()=>{$('carrinho-painel').hidden=true;});
    $('finalizar-pedido').addEventListener('click',()=>{if(!Object.keys(carrinho()).length)return;alert('Pedido simulado com sucesso! Nenhuma compra ou cobrança foi realizada.');salvar('petlar-carrinho',{});renderCarrinho();$('carrinho-painel').hidden=true;});renderProdutos();renderCarrinho();

    // Login demonstrativo: não recebe nem salva senhas.
    const modal=$('modal-login');
    function atualizarLogin(){const nome=ler('petlar-visitante','');document.querySelector('.botao-login').textContent=nome?'Olá, '+nome.split(' ')[0]:'Entrar';$('sair-login-demo').hidden=!nome;}
    function fecharLogin(){modal.hidden=true;document.body.style.overflow='';}
    document.querySelector('.botao-login').addEventListener('click',()=>{modal.hidden=false;document.body.style.overflow='hidden';$('nome-login').value=ler('petlar-visitante','');$('nome-login').focus();});
    $('fechar-login').addEventListener('click',fecharLogin);modal.addEventListener('click',e=>{if(e.target===modal)fecharLogin();});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)fecharLogin();});
    $('form-login-demo').addEventListener('submit',e=>{e.preventDefault();const nome=$('nome-login').value.trim();if(!nome)return;salvar('petlar-visitante',nome);atualizarLogin();fecharLogin();});
    $('sair-login-demo').addEventListener('click',()=>{localStorage.removeItem('petlar-visitante');atualizarLogin();fecharLogin();});atualizarLogin();
});
