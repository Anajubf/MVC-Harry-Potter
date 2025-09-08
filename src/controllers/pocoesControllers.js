import dados from "../models/dados.js";
const { pocoes } = dados;

const getAllPocoes = (req, res) => {

    const resultado = pocoes;

    res.status(200).json({
        total: resultado.length,
        data: resultado
    })
}

const pocoesId = (req, res) => {
    const id = parseInt(req.params.id);

    const pocao = pocoes.find(p => p.id === id);

    if(pocao) {
        res.status(200).json(pocao);
    } else {
        res.status(404).json({
            mensagem: "Poção nao encontrado!"
        })
    }
    res.status(200).json(pocao);
}

export { getAllPocoes, pocoesId };