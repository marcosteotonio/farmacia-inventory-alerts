export const product = {
    "slug": "farmacia-inventory-alerts",
    "title": "Farmácia Inventory Alerts",
    "domain": "farmácias e drogarias",
    "accent": "oklch(57% 0.16 95)",
    "entities": [
        "Produtos",
        "Lotes",
        "Fornecedores",
        "Alertas"
    ],
    "features": [
        "Alertas por estoque mínimo",
        "Controle de validade",
        "Relatórios de ruptura",
        "Auditoria de movimentações"
    ],
    "api": "estoque"
};
export const records = product.entities.map((name, index) => ({ id: index + 1, name, status: index % 2 === 0 ? 'Operacional' : 'Em revisão', owner: ['Operações', 'Produto', 'Suporte', 'Financeiro'][index % 4] }));
