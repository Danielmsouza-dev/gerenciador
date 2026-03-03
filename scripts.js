// URL fornecida por você + o recurso /clientes
const API_URL = "https://crudcrud.com/api/57e3863129bf4b67b15f6208a62fa686/clientes";

const clientForm = document.getElementById('client-form');
const clientList = document.getElementById('client-list');

// --- FUNÇÃO PARA LISTAR (GET) ---
async function fetchClients() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Erro ao buscar dados");
        
        const clients = await response.json();
        renderClients(clients);
    } catch (error) {
        console.error("Erro no GET:", error);
        clientList.innerHTML = `<li class="loading" style="color:red">Erro: API offline ou link expirado.</li>`;
    }
}

// --- FUNÇÃO PARA CADASTRAR (POST) ---
clientForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nameValue = document.getElementById('name').value;
    const emailValue = document.getElementById('email').value;

    const novoCliente = {
        name: nameValue,
        email: emailValue
    };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(novoCliente)
        });

        if (response.ok) {
            clientForm.reset(); // Limpa os inputs
            fetchClients();    // Atualiza a lista na tela
        } else {
            alert("Erro ao salvar. Verifique o link da API.");
        }
    } catch (error) {
        console.error("Erro no POST:", error);
        alert("Falha de conexão.");
    }
});

// --- FUNÇÃO PARA EXCLUIR (DELETE) ---
async function deleteClient(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            fetchClients(); // Recarrega após deletar
        } else {
            alert("Não foi possível deletar.");
        }
    } catch (error) {
        console.error("Erro no DELETE:", error);
    }
}

// --- FUNÇÃO PARA RENDERIZAR O HTML ---
function renderClients(clients) {
    clientList.innerHTML = ''; // Limpa a lista antes de renderizar

    if (clients.length === 0) {
        clientList.innerHTML = '<li class="loading">Nenhum cliente cadastrado ainda.</li>';
        return;
    }

    clients.forEach(client => {
        const li = document.createElement('li');
        // Usamos client._id porque o CrudCrud gera o ID com underline
        li.innerHTML = `
            <div>
                <strong>${client.name}</strong><br>
                <small style="color: #666">${client.email}</small>
            </div>
            <button class="btn-delete" onclick="deleteClient('${client._id}')">Excluir</button>
        `;
        clientList.appendChild(li);
    });
}

// Inicia a aplicação
fetchClients();