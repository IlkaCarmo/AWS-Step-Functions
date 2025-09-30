exports.handler = async (event) => {
    console.log("Evento recebido:", JSON.stringify(event));

    const dadosProcessados = {
        id: event.id || "123",
        nome: event.nome || "Arquivo",
        status: "Processado"
    };

    return dadosProcessados;
};
