import dados from "../models/dados.js";
const { animais } = dados;

const getAllAnimais = (req, res) => {
    const resultado = animais;

    res.status(200).json({
        total: resultado.length,
        data: resultado
    })
}

const animaisId = (req, res) => {
    const id = parseInt(req.params.id);

    const animal = animais.find(a => a.id === id);

    if(animal) {
        res.status(200).json(animal);
    } else {
        res.status(404).json({
            mensagem: "Animal nao encontrado!"
        })
    }
    res.status(200).json(animal);
}

export { getAllAnimais, animaisId };