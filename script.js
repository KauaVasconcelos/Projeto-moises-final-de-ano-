
var formAEP = document.getElementById("formAEP");

if (formAEP) {
    formAEP.addEventListener("submit", function(event) {
        event.preventDefault();

        var usuario = localStorage.getItem("usuarioLogado");
        var tipoUsuario = localStorage.getItem("tipoUsuario");

        if (!usuario || !tipoUsuario) {
            document.getElementById("mensagemAEP").textContent = "Faça login para cadastrar um item.";
            return;
        }

        var nome = document.getElementById("nomeItem").value.trim();
        var arquivo = document.getElementById("btnImgAEP").files[0];

        if (nome === "" || !arquivo) {
            document.getElementById("mensagemAEP").textContent = "Preencha todos os campos.";
            return;
        }

        var leitor = new FileReader();

        leitor.onload = function() {
            var itens = JSON.parse(localStorage.getItem("itensAEP")) || [];
            itens.push({
                nome: nome,
                imagem: leitor.result,
                dono: usuario
            });
            localStorage.setItem("itensAEP", JSON.stringify(itens));
            document.getElementById("mensagemAEP").textContent = "Item cadastrado com sucesso!";
            formAEP.reset();
            window.location.href = "aep.html";
        };

        leitor.readAsDataURL(arquivo);
    });
}


var listaItens = document.getElementById("listaItens");

if (listaItens) {
    var itensSalvos = JSON.parse(localStorage.getItem("itensAEP")) || [];

   
    if (itensSalvos.length === 0) {
        itensSalvos = [
            { nome: "Bolsa", imagem: "bolsa.jpg", dono: "ETEC" },
            { nome: "Casaco", imagem: "casaco.webp", dono: "ETEC" },
            { nome: "Garrafa de água", imagem: "garrafaAgua.webp", dono: "ETEC" },
            { nome: "Lápis, borracha e caderninho", imagem: "artigos-de-papelaria-na-tabela-45427866.webp", dono: "ETEC" }
        ];
        localStorage.setItem("itensAEP", JSON.stringify(itensSalvos));
    }

    var usuarioAtual = localStorage.getItem("usuarioLogado");
    var administrador = localStorage.getItem("tipoUsuario") === "admin" && usuarioAtual === "moises";

    listaItens.innerHTML = "";

    for (var i = 0; i < itensSalvos.length; i++) {
        var novoCard = document.createElement("div");
        novoCard.className = "card-item";

        var imagem = document.createElement("img");
        imagem.src = itensSalvos[i].imagem;
        imagem.alt = itensSalvos[i].nome;

        var nomeItem = document.createElement("h3");
        nomeItem.textContent = itensSalvos[i].nome;

        novoCard.appendChild(imagem);
        novoCard.appendChild(nomeItem);

     
        if (usuarioAtual && (administrador || itensSalvos[i].dono === usuarioAtual)) {
            var botoesItem = document.createElement("div");
            botoesItem.className = "botoes-crud";

            var editarItem = document.createElement("button");
            editarItem.type = "button";
            editarItem.className = "meu-btn btn-editar";
            editarItem.textContent = "Editar";
            editarItem.setAttribute("data-indice", i);

            editarItem.addEventListener("click", function() {
                var indice = Number(this.getAttribute("data-indice"));
                var novoNome = prompt("Digite o novo nome do item:", itensSalvos[indice].nome);

                if (novoNome === null || novoNome.trim() === "") {
                    return;
                }

                itensSalvos[indice].nome = novoNome.trim();
                localStorage.setItem("itensAEP", JSON.stringify(itensSalvos));
                window.location.reload();
            });

            var excluirItem = document.createElement("button");
            excluirItem.type = "button";
            excluirItem.className = "meu-btn btn-excluir";
            excluirItem.textContent = "Excluir";
            excluirItem.setAttribute("data-indice", i);

            excluirItem.addEventListener("click", function() {
                var indice = Number(this.getAttribute("data-indice"));

                if (confirm("Tem certeza que deseja excluir este item?")) {
                    itensSalvos.splice(indice, 1);
                    localStorage.setItem("itensAEP", JSON.stringify(itensSalvos));
                    window.location.reload();
                }
            });

            botoesItem.appendChild(editarItem);
            botoesItem.appendChild(excluirItem);
            novoCard.appendChild(botoesItem);
        }

        listaItens.appendChild(novoCard);
    }
}

var formConta = document.getElementById("formConta");

if (formConta) {
    formConta.addEventListener("submit", function(event) {
        event.preventDefault();

        var nome = document.getElementById("NomeCompl").value.trim();
        var email = document.getElementById("emailInst").value.trim().toLowerCase();
        var senha = document.getElementById("senhaConta").value;

        var usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        var existe = false;

        for (var i = 0; i < usuarios.length; i++) {
            if (usuarios[i].email === email) {
                existe = true;
            }
        }

        if (existe) {
            document.getElementById("mensagemConta").textContent = "Este e-mail já está cadastrado.";
        } else {
            usuarios.push({ nome: nome, email: email, senha: senha });
            localStorage.setItem("usuarios", JSON.stringify(usuarios));
            document.getElementById("mensagemConta").textContent = "Conta criada! Agora faça login.";
            formConta.reset();
        }
    });
}


var formLogin = document.getElementById("formLogin");

if (formLogin) {
    formLogin.addEventListener("submit", function(event) {
        event.preventDefault();

        var email = document.getElementById("emailLogin").value.trim().toLowerCase();
        var senha = document.getElementById("senhaLogin").value;
        var usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        var encontrou = false;

        if (email === "moises" && senha === "adm123") {
            localStorage.setItem("usuarioLogado", "moises");
            localStorage.setItem("tipoUsuario", "admin");
            window.alert('Bem-vindo, administrador.')
            window.location.href = "index.html";
            return;
        }

        for (var i = 0; i < usuarios.length; i++) {
            if (usuarios[i].email === email && usuarios[i].senha === senha) {
                encontrou = true;
                localStorage.setItem("usuarioLogado", email);
                localStorage.setItem("tipoUsuario", "usuario");
            }
        }

        if (encontrou) {
            window.location.href = "meuperfil.html";
        } else {
            document.getElementById("mensagemLogin").textContent = "E-mail ou senha incorretos. Confira os dados ou crie uma conta.";
        }
    });
}


var formPerfil = document.getElementById("formPerfil");

if (formPerfil) {
    var perfilSalvo = JSON.parse(localStorage.getItem("perfilETEC")) || {};

    document.getElementById("nomeCompleto").value = perfilSalvo.nome || "";
    document.getElementById("nomeUsuario").value = perfilSalvo.usuario || "";
    document.getElementById("Unidade").value = perfilSalvo.unidade || "";
    document.getElementById("Curso").value = perfilSalvo.curso || "";
    document.getElementById("biografia").value = perfilSalvo.bio || "";

    if (perfilSalvo.foto) {
        document.getElementById("fotoPerfil").src = perfilSalvo.foto;
    }

    var inputFoto = document.getElementById("inputFoto");

    inputFoto.addEventListener("change", function() {
        var arquivo = inputFoto.files[0];

        if (arquivo) {
            var leitorFoto = new FileReader();
            leitorFoto.onload = function() {
                document.getElementById("fotoPerfil").src = leitorFoto.result;
                perfilSalvo.foto = leitorFoto.result;
            };
            leitorFoto.readAsDataURL(arquivo);
        }
    });

    formPerfil.addEventListener("submit", function(event) {
        event.preventDefault();

        var perfil = {
            nome: document.getElementById("nomeCompleto").value,
            usuario: document.getElementById("nomeUsuario").value,
            unidade: document.getElementById("Unidade").value,
            curso: document.getElementById("Curso").value,
            bio: document.getElementById("biografia").value,
            foto: perfilSalvo.foto || ""
        };

        localStorage.setItem("perfilETEC", JSON.stringify(perfil));
        document.getElementById("mensagemPerfil").textContent = "Perfil salvo com sucesso!";
    });
}


var botoesInscricao = document.getElementsByClassName("btn-inscricao");

for (var j = 0; j < botoesInscricao.length; j++) {
    botoesInscricao[j].addEventListener("click", function() {
        var clube = this.getAttribute("data-clube");
        var vagas = Number(this.getAttribute("data-vagas"));
        var inscricoes = JSON.parse(localStorage.getItem("inscricoes")) || [];

        if (inscricoes.indexOf(clube) !== -1) {
            alert("Você já está inscrito nesta atividade.");
        } else if (vagas > 0) {
            vagas = vagas - 1;
            this.setAttribute("data-vagas", vagas);
            this.parentElement.querySelector("strong").textContent = vagas;
            inscricoes.push(clube);
            localStorage.setItem("inscricoes", JSON.stringify(inscricoes));
            alert("Inscrição realizada!");
        } else {
            alert("Não há vagas disponíveis.");
        }
    });
}



function ehAdministrador() {
    return localStorage.getItem("tipoUsuario") === "admin" && localStorage.getItem("usuarioLogado") === "moises";

}

function montarCrud(tipo) {
    var ehPasseio = tipo === "passeios";
    var area = document.getElementById(ehPasseio ? "areaAdminPasseios" : "areaAdminAtividades");
    var lista = document.getElementById(ehPasseio ? "listaPasseios" : "listaAtividades");

    if (!area || !lista) return;

    var chave = ehPasseio ? "passeiosETEC" : "atividadesETEC";
    var dados = JSON.parse(localStorage.getItem(chave));

    if (!dados) {
        if (ehPasseio) {
            dados = [
                {nome: "Museu do Ipiranga", data: "28 de novembro, às 13h", imagem: "museu-do-ipiranga-2.jpg", descricao: "Conheça um dos principais museus históricos do Brasil. O espaço apresenta exposições sobre a formação do país, a Independência e diferentes momentos da história brasileira."},
                {nome: "Museu Catavento", data: "19 de dezembro, às 13h30", imagem: "museu-catavento-sao-paulo-11-820x547-1.jpg", descricao: "Um museu dedicado à ciência e à tecnologia, com experiências interativas sobre temas como universo, vida, engenho e sociedade. Uma oportunidade de aprender de forma prática e divertida."}
            ];
        } else {
            dados = [
                {nome: "Clube de Robótica", descricao: "Conheça e desenvolva projetos de robótica.", vagas: 30, imagem: "clube de robotica.jpg"},
                {nome: "Time de Futebol", descricao: "Participe dos treinos de futebol.", vagas: 28, imagem: "time_futebol.jpeg"},
                {nome: "Clube de Literatura", descricao: "Atividades de leitura e literatura.", vagas: 30, imagem: "Clube_literatura.jpg"},
                {nome: "Time de Vôlei", descricao: "Participe dos treinos de vôlei.", vagas: 24, imagem: "time de volei.jpg"},
                {nome: "Clube de Artes", descricao: "Atividades de desenho e criação.", vagas: 30, imagem: "clube_artes.jpg"}
            ];
        }
        localStorage.setItem(chave, JSON.stringify(dados));
    }

    if (ehPasseio) {
        for (var atual = 0; atual < dados.length; atual++) {
            if (dados[atual].nome === "Museu do Ipiranga" && dados[atual].descricao === "Passeio acadêmico ao Museu do Ipiranga.") {
                dados[atual].descricao = "Conheça um dos principais museus históricos do Brasil. O espaço apresenta exposições sobre a formação do país, a Independência e diferentes momentos da história brasileira.";
            }
            if (dados[atual].nome === "Museu Catavento" && dados[atual].descricao === "Visita ao Museu Catavento.") {
                dados[atual].descricao = "Um museu dedicado à ciência e à tecnologia, com experiências interativas sobre temas como universo, vida, engenho e sociedade. Uma oportunidade de aprender de forma prática e divertida.";
            }
        }
        localStorage.setItem(chave, JSON.stringify(dados));
    }

    if (ehAdministrador()) {
        area.innerHTML = '<div class="crud-admin"><h2>Painel do administrador</h2><p>Você está conectado como administrador. Aqui é possível cadastrar, editar e excluir registros.</p><form id="formCrud"><label>Nome:</label><input type="text" id="crudNome" required><label>' + (ehPasseio ? 'Data e horário:' : 'Descrição:') + '</label><input type="text" id="crudInfo" required><label>Nome do arquivo da imagem:</label><input type="text" id="crudImagem" placeholder="Ex: imagem.jpg"><label>' + (ehPasseio ? 'Descrição:' : 'Quantidade de vagas:') + '</label><input type="' + (ehPasseio ? 'text' : 'number') + '" id="crudExtra" ' + (ehPasseio ? '' : 'min="0" value="30"') + '><button class="meu-btn" type="submit">Cadastrar</button><button class="meu-btn" id="sairAdmin" type="button">Sair da administração</button></form></div>';

        document.getElementById("formCrud").addEventListener("submit", function(event) {
            event.preventDefault();
            var novo = {
                nome: document.getElementById("crudNome").value.trim(),
                imagem: document.getElementById("crudImagem").value.trim(),
                descricao: ehPasseio ? document.getElementById("crudExtra").value.trim() : document.getElementById("crudInfo").value.trim()
            };
            if (ehPasseio) novo.data = document.getElementById("crudInfo").value.trim();
            else novo.vagas = Number(document.getElementById("crudExtra").value);
            dados.push(novo);
            localStorage.setItem(chave, JSON.stringify(dados));
            montarCrud(tipo);
        });

        document.getElementById("sairAdmin").addEventListener("click", function() {
            localStorage.removeItem("usuarioLogado");
            localStorage.removeItem("tipoUsuario");
            window.location.reload();
        });
    } else {
        area.innerHTML = '<p class="aviso-admin">Somente o administrador pode cadastrar, editar ou excluir registros. Faça login para acessar sua conta.</p>';
    }

    lista.innerHTML = "";
    for (var i = 0; i < dados.length; i++) {
        var card = document.createElement("div");
        card.className = ehPasseio ? "passeio" : "clube";
        var imagem = document.createElement("img");
        imagem.src = dados[i].imagem || "logo.webp";
        imagem.alt = dados[i].nome;
        var conteudo = document.createElement("div");
        var titulo = document.createElement("h2");
        titulo.textContent = dados[i].nome;
        conteudo.appendChild(titulo);
        var info = document.createElement("p");
        info.textContent = ehPasseio ? "Data: " + (dados[i].data || "A definir") : dados[i].descricao;
        conteudo.appendChild(info);
        if (ehPasseio && dados[i].descricao) {
            var descricao = document.createElement("p");
            descricao.className = "descricao-passeio";
            descricao.textContent = dados[i].descricao;
            conteudo.appendChild(descricao);
        }
        if (!ehPasseio) {
            var vagas = document.createElement("p");
            vagas.textContent = "Vagas: " + dados[i].vagas;
            conteudo.appendChild(vagas);
        }
        card.appendChild(imagem);
        card.appendChild(conteudo);

        if (!ehPasseio && !ehAdministrador()) {
            var inscricao = document.createElement("button");
            inscricao.className = "meu-btn btn-inscricao";
            inscricao.textContent = "Inscrever-se";
            inscricao.addEventListener("click", (function(indiceAtividade) {
                return function() {
                var inscricoes = JSON.parse(localStorage.getItem("inscricoes")) || [];
                if (inscricoes.indexOf(dados[indiceAtividade].nome) !== -1) {
                    alert("Você já está inscrito nesta atividade.");
                } else if (dados[indiceAtividade].vagas > 0) {
                    dados[indiceAtividade].vagas--;
                    inscricoes.push(dados[indiceAtividade].nome);
                    localStorage.setItem("inscricoes", JSON.stringify(inscricoes));
                    localStorage.setItem(chave, JSON.stringify(dados));
                    alert("Inscrição realizada!");
                    montarCrud(tipo);
                } else {
                    alert("Não há vagas disponíveis.");
                }
                };
            })(i));
            conteudo.appendChild(inscricao);
        }

        if (ehAdministrador()) {
            var botoes = document.createElement("div");
            botoes.className = "botoes-crud";
            var editar = document.createElement("button");
            editar.className = "meu-btn btn-editar";
            editar.textContent = "Editar";
            editar.setAttribute("data-indice", i);
            editar.addEventListener("click", function() {
                var indice = Number(this.getAttribute("data-indice"));
                var nome = prompt("Novo nome:", dados[indice].nome);
                if (nome === null || nome.trim() === "") return;
                var infoAtual = ehPasseio ? dados[indice].data : dados[indice].descricao;
                var novaInfo = prompt(ehPasseio ? "Nova data e horário:" : "Nova descrição:", infoAtual || "");
                if (novaInfo === null) return;
                var imagemAtual = prompt("Nome do arquivo da imagem:", dados[indice].imagem || "");
                if (imagemAtual === null) return;
                dados[indice].nome = nome.trim();
                dados[indice].imagem = imagemAtual.trim();
                if (ehPasseio) {
                    dados[indice].data = novaInfo;
                    var desc = prompt("Descrição:", dados[indice].descricao || "");
                    if (desc !== null) dados[indice].descricao = desc;
                } else {
                    dados[indice].descricao = novaInfo;
                    var novaVaga = prompt("Quantidade de vagas:", dados[indice].vagas);
                    if (novaVaga !== null && novaVaga !== "" && !isNaN(novaVaga)) dados[indice].vagas = Number(novaVaga);
                }
                localStorage.setItem(chave, JSON.stringify(dados));
                montarCrud(tipo);
            });
            var excluir = document.createElement("button");
            excluir.className = "meu-btn btn-excluir";
            excluir.textContent = "Excluir";
            excluir.setAttribute("data-indice", i);
            excluir.addEventListener("click", function() {
                var indice = Number(this.getAttribute("data-indice"));
                if (confirm("Tem certeza que deseja excluir este registro?")) {
                    dados.splice(indice, 1);
                    localStorage.setItem(chave, JSON.stringify(dados));
                    montarCrud(tipo);
                }
            });
            botoes.appendChild(editar);
            botoes.appendChild(excluir);
            conteudo.appendChild(botoes);
        }
        lista.appendChild(card);
    }
}

montarCrud("passeios");
montarCrud("atividades");