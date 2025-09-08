import dados from "../models/dados.js";
const { bruxos } = dados;

const getAllBruxos = (req, res) => {
    const resultado = bruxos;

    res.status(200).json({
        total: resultado.length,
        data: resultado
    })
}
 
const bruxosId = (req, res) => {
    const id = parseInt(req.params.id);

    const bruxo = bruxos.find(b => b.id === id);

    if(bruxo) {
        res.status(200).json(bruxo);
    } else {
        res.status(404).json({
            mensagem: "Bruxo(a) nao encontrado!"
        })
    }
    res.status(200).json(bruxo);
}

export { getAllBruxos, bruxosId };