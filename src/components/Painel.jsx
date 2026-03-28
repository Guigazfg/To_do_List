import React, { useState } from 'react';
import './Painel.css';

export function Painel() {
  const [tarefas, setTarefas] = useState([]);
  const [texto, setTexto] = useState('');

  function adicionar() {
    if (texto.trim() !== '') {
      const novaTarefa = {
        texto: texto,
        concluida: false,
      };

      setTarefas([...tarefas, novaTarefa]);
      setTexto('');
    }
  }

  function deletar(index) {
    const novaLista = tarefas.filter((_, i) => i !== index);
    setTarefas(novaLista);
  }

  function toggleTarefa(index) {
    const novaLista = [...tarefas];
    novaLista[index].concluida = !novaLista[index].concluida;
    setTarefas(novaLista);
  }

  return (
    <div className="container">
      <div className="painel">
        <h1 className="titulo">To-do List</h1>

        <div className="input-area">
          <input
            type="text"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Escreva sua tarefa"
            maxLength="20"
          />
          <button onClick={adicionar}>Adicionar</button>
        </div>

        <div className="lista">
          {tarefas.map((tarefa, index) => (
            <div className="tarefa" key={index}>
              <label className="checkbox-container">
                <input
                  type="checkbox"
                  checked={tarefa.concluida}
                  onChange={() => toggleTarefa(index)}
                />
                <span className="checkmark"></span>
              </label>

              <span
                style={{
                  textDecoration: tarefa.concluida ? 'line-through' : 'none',
                  opacity: tarefa.concluida ? 0.6 : 1,
                }}
              >
                {tarefa.texto}
              </span>
              <button className="delete" onClick={() => deletar(index)}>
                <img src="/lixeira-de-reciclagem.png" alt="Deletar" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
