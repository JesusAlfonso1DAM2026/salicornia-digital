const API = "http://localhost:4000/api";

export async function fetchFieldbook(planchaId) {
  const res = await fetch(`${API}/fieldbook?planchaId=${planchaId}`);
  return res.json();
}

export async function createFieldbookEntry(payload) {
  const res = await fetch(`${API}/fieldbook`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return res.json();
}


