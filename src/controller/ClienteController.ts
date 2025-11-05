import { ClienteDTO } from "../model/Cliente.js";
import type { Request, Response } from "express";

class ClienteController extends ClienteDTO {

    static async todos(req: Request, res: Response): Promise<Response> {
        try {
            const listaClientes: Array<ClienteDTO> | null = await ClienteDTO.listarClientes();
            return res.status(200).json(listaClientes);

        } catch (error) {
            console.error(`Erro ao consultar modelo. ${error}`);
            return res.status(500).json({ mensagem: "Não foi possivel acessar a lista de clientes." });

        }
    }

    static async novo(req: Request, res: Response): Promise<Response> {
        try {
            const dadosRecebidosCliente = req.body;
            const respostaModelo = await ClienteDTO.cadastrarCliente(dadosRecebidosCliente);

            if (respostaModelo) {
                return res.status(201).json({ mensagem: "Cliente cadastrado com sucesso." });

            } else {
                return res.status(400).json({ mensagem: "Erro ao cadastrar cliente." });
            }

        } catch (error) {
            console.error(`Erro no modelo. ${error}`);
            return res.status(500).json({ mensagem: "Não foi possível inserir o cliente" });
        }
    }
   static async atualizar(req: Request, res: Response): Promise<any> {
    try {
        const idCliente = parseInt(req.params.idCliente as string);
        const clienteRecebido: ClienteDTO = req.body;
        
        const clienteAtualizado = new ClienteDTO(clienteRecebido.nome, clienteRecebido.cpf);
        const respostaModelo = await ClienteDTO.atualizarCliente(idCliente, clienteAtualizado);
        
        
        if (respostaModelo) {
            return res.status(200).json({ mensagem: "Cliente atualizado com sucesso!" });
        } else {
            return res.status(400).json({ mensagem: "Erro ao atualizar cliente." });
        }
    } catch (error) {
        console.error(`Erro ao atualizar cliente: ${error}`);
        return res.status(500).json({ mensagem: "Erro interno ao atualizar cliente." });
    }
  }
//DELETE
  static async remover(req: Request, res: Response): Promise<any> {
    try {
        const idCliente = parseInt(req.params.idCliente as string);
        const respostaModelo = await ClienteDTO.deletar(idCliente);
        
        if (respostaModelo) {
            return res.status(200).json({ mensagem: "Cliente removido com sucesso!" });
        } else {
            return res.status(400).json({ mensagem: "Erro ao remover cliente." });
        }
    } catch (error) {
        console.error(`Erro ao remover cliente: ${error}`);
        return res.status(500).json({ mensagem: "Erro interno ao remover cliente." });
    }
  }
}

export default ClienteController;