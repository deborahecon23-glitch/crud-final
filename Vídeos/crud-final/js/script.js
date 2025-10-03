
const estoqueMax = 'produtosCRUD';
let inventario = [];


function iniciarIventario() {
    const dados = localStorage.getItem(estoqueMax);
    inventario = dados ? JSON.parse(dados) : [];
}


function salvarProdutos() {
    localStorage.setItem(estoqueMax, JSON.stringify(inventario));
}




if (document.getElementById('formulario-produto')) {
    iniciarIventario(); 

    const formulario = document.getElementById('formulario-produto');
    const inputIdEdicao = document.getElementById('produto-id-edicao');
    const urlParams = new URLSearchParams(window.location.search);
    const idParaEdicao = urlParams.get('id');

    
    if (idParaEdicao) {
        document.getElementById('titulo-pagina').textContent = 'Editar Produto';
        document.getElementById('botao-salvar').textContent = 'Salvar Alterações';
        
        const editarItem = inventario.find(p => p.id == idParaEdicao);
        
        if (editarItem) {
            
            document.getElementById('nome').value = editarItem.nome;
            document.getElementById('preco').value = editarItem.preco;
            document.getElementById('categoria').value = editarItem.categoria;
            document.getElementById('origem').value = editarItem.origem;
            document.getElementById('lote').value = editarItem.lote;
            document.getElementById('validade').value = editarItem.validade;
            
            
            inputIdEdicao.value = idParaEdicao;
        }
    }

    
    formulario.addEventListener('submit', function(event) {
        event.preventDefault();

       
        let precoFormatado = document.getElementById('preco').value.replace(',', '.');

        const produtoNovo = {
            id: inputIdEdicao.value ? parseInt(inputIdEdicao.value) : 0, 
            nome: document.getElementById('nome').value,
            preco: parseFloat(precoFormatado),
            categoria: document.getElementById('categoria').value,
            origem: document.getElementById('origem').value,
            lote: document.getElementById('lote').value,
            validade: document.getElementById('validade').value
        };

        if (produtoNovo.id) {
            
            const index = inventario.findIndex(p => p.id == produtoNovo.id);
            if (index !== -1) {
                inventario[index] = produtoNovo;
            }
        } else {
            
            produtoNovo.id = Date.now(); 
            inventario.push(produtoNovo);
        }

        salvarProdutos();
        
        window.location.href = 'lista.html';
    });
}



if (document.getElementById('tabela-produtos')) {
    iniciarIventario();
    renderizarLista();
}


function renderizarLista() {
    const corpoTabela = document.getElementById('corpo-tabela-produtos');
    const mensagemVazia = document.getElementById('lista-vazia-msg');
    
    corpoTabela.innerHTML = ''; 
    if (inventario.length === 0) {
        mensagemVazia.style.display = 'block';
        return;
    }

    mensagemVazia.style.display = 'none';

    inventario.forEach(produto => {
        const tr = document.createElement('tr');
        const precoFormatado = 'R$ ' + produto.preco.toFixed(2).replace('.', ',');

            tr.innerHTML = `
            <td>${produto.nome}</td>
            <td>${precoFormatado}</td>
            <td>${produto.categoria}</td>
            <td>${produto.origem}</td>    
            <td>${produto.lote}</td>
            <td>${produto.validade}</td>
            <td>
                <button class="botao-editar" data-id="${produto.id}">Editar</button>
                <button class="botao-excluir" data-id="${produto.id}">Excluir</button>
            </td>
`;

        corpoTabela.appendChild(tr);
    });

   
    anexarListenersAcoes();
}


function anexarListenersAcoes() {
    
    document.querySelectorAll('.botao-excluir').forEach(button => {
        button.addEventListener('click', function() {
            const idExcluir = this.getAttribute('data-id');
            excluirProduto(idExcluir);
        });
    });

   
    document.querySelectorAll('.botao-editar').forEach(button => {
        button.addEventListener('click', function() {
            const idEditar = this.getAttribute('data-id');
            window.location.href = `cadastro.html?id=${idEditar}`;
        });
    });
}



function excluirProduto(id) {
    if (confirm('Tem certeza que deseja excluir este produto?')) {
        inventario = inventario.filter(inventario => inventario.id != id);
        
        salvarProdutos(); 
        renderizarLista(); 
    }
}