const API_BASE = "http://localhost:8000";

const demandForm = document.getElementById("demand-form");
const formStatus = document.getElementById("form-status");
const statusBox = document.getElementById("status-box");
const demandList = document.getElementById("demand-list");
const summaryBox = document.getElementById("summary-box");
const reloadBtn = document.getElementById("reload-btn");

function todayString() {
  return new Date().toISOString().slice(0, 10);
}

async function loadSummary() {
  try {
    const response = await fetch(`${API_BASE}/summary`);
    const data = await response.json();
    summaryBox.textContent = `Total: ${data.total} | Pendentes: ${data.pending} | Em andamento: ${data.in_progress} | Concluídas: ${data.done}`;
  } catch (error) {
    summaryBox.textContent = "Erro ao carregar resumo.";
    console.error(error);
  }
}

async function loadDemands() {
  statusBox.textContent = "Carregando demandas...";
  statusBox.classList.remove("error");
  demandList.innerHTML = "";
  try {
    const response = await fetch(`${API_BASE}/demands`);
    const data = await response.json();
    const demands = data.demands;
    if (!demands || demands.length === 0) {
      statusBox.textContent = "Nenhuma demanda cadastrada.";
      return;
    }
    statusBox.textContent = `${demands.length} demanda(s) encontrada(s).`;
    demands.forEach((demand) => {
      const item = document.createElement("li");
      item.innerHTML = `
        <strong>${demand.title}</strong>
        <span>${demand.category} · ${demand.status} · ${demand.owner}</span>
        <p>${demand.description}</p>
      `;
      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.textContent = "Excluir";
      deleteBtn.addEventListener("click", () => deleteDemand(demand.id));
      item.appendChild(deleteBtn);
      demandList.appendChild(item);
    });
  } catch (error) {
    statusBox.textContent = "Erro ao acessar a API. Verifique se os containers estão ativos.";
    statusBox.classList.add("error");
    console.error(error);
  }
}

async function deleteDemand(id) {
  try {
    const response = await fetch(`${API_BASE}/demands/${id}`, { method: "DELETE" });
    if (!response.ok) {
      throw new Error("Falha ao excluir");
    }
    await loadDemands();
    await loadSummary();
  } catch (error) {
    statusBox.textContent = "Erro ao excluir demanda.";
    statusBox.classList.add("error");
    console.error(error);
  }
}

demandForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  formStatus.textContent = "Enviando...";
  const payload = {
    title: document.getElementById("title").value.trim(),
    category: document.getElementById("category").value.trim(),
    description: document.getElementById("description").value.trim(),
    status: document.getElementById("status").value,
    owner: document.getElementById("owner").value.trim(),
    created_at: todayString(),
  };
  try {
    const response = await fetch(`${API_BASE}/demands`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      throw new Error("Falha ao cadastrar");
    }
    demandForm.reset();
    formStatus.textContent = "Demanda cadastrada com sucesso.";
    await loadDemands();
    await loadSummary();
  } catch (error) {
    formStatus.textContent = "Erro ao cadastrar demanda.";
    console.error(error);
  }
});

reloadBtn.addEventListener("click", loadDemands);

loadSummary();
loadDemands();
