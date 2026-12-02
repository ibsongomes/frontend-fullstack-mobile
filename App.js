import React, { useState, useEffect } from 'react';
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import { styles } from './styles';

const API_URL = 'https://backend-fullstack-9rfx.onrender.com/comidas';

export default function App() {
  const [todasComidas, setTodasComidas] = useState([]);
  const [comidas, setComidas] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [mensagem, setMensagem] = useState({ texto: '', erro: false });

  const [idEdicao, setIdEdicao] = useState(null);
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [preco, setPreco] = useState('');
  const [buscaNome, setBuscaNome] = useState('');

  async function fazerRequisicao(url, opcoes = {}) {
    const resposta = await fetch(url, opcoes);

    if (!resposta.ok) {
      const erro = await resposta.json().catch(() => ({}));
      throw new Error(erro.mensagem || 'Não foi possível concluir a operação');
    }

    if (resposta.status === 204) {
      return null;
    }

    return resposta.json();
  }

  function mostrarMensagem(texto, erro = false) {
    setMensagem({ texto, erro });
  }

  async function listarComidas() {
    setCarregando(true);
    mostrarMensagem('Carregando comidas...');
    try {
      const dados = await fazerRequisicao(API_URL);
      setTodasComidas(dados);
      setComidas(dados);
      if (dados.length === 0) {
        mostrarMensagem('Nenhuma comida cadastrada');
      } else {
        mostrarMensagem(`${dados.length} comida(s) encontrada(s)`);
      }
    } catch (erro) {
      setTodasComidas([]);
      setComidas([]);
      mostrarMensagem(erro.message, true);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    listarComidas();
  }, []);

  function buscarComidaPorNome() {
    const termo = buscaNome.trim().toLowerCase();
    if (!termo) {
      mostrarMensagem('Informe um nome para realizar a busca', true);
      return;
    }

    const filtradas = todasComidas.filter((item) =>
      item.nome.toLowerCase().includes(termo)
    );

    setComidas(filtradas);
    if (filtradas.length === 0) {
      mostrarMensagem('Nenhuma comida encontrada com esse nome', true);
    } else {
      mostrarMensagem(`${filtradas.length} comida(s) encontrada(s)`);
    }
  }

  function limparBusca() {
    setBuscaNome('');
    setComidas(todasComidas);
    if (todasComidas.length === 0) {
      mostrarMensagem('Nenhuma comida cadastrada');
    } else {
      mostrarMensagem(`${todasComidas.length} comida(s) encontrada(s)`);
    }
  }

  async function salvarComida() {
    if (!nome.trim() || !descricao.trim()) {
      mostrarMensagem('Preencha nome e descrição', true);
      return;
    }

    const comida = {
      nome: nome.trim(),
      descricao: descricao.trim(),
    };

    if (preco.trim() !== '') {
      comida.preco = Number(preco.replace(',', '.'));
    }

    const estaEditando = Boolean(idEdicao);
    const url = estaEditando ? `${API_URL}/${idEdicao}` : API_URL;
    const metodo = estaEditando ? 'PUT' : 'POST';

    try {
      await fazerRequisicao(url, {
        method: metodo,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(comida),
      });

      limparFormulario();
      setBuscaNome('');
      mostrarMensagem(estaEditando ? 'Comida atualizada' : 'Comida cadastrada');
      await listarComidas();
    } catch (erro) {
      mostrarMensagem(erro.message, true);
    }
  }

  async function carregarComidaParaEdicao(id) {
    try {
      const comida = await fazerRequisicao(`${API_URL}/${id}`);
      setIdEdicao(comida._id);
      setNome(comida.nome);
      setDescricao(comida.descricao);
      setPreco(comida.preco != null ? String(comida.preco) : '');
    } catch (erro) {
      mostrarMensagem(erro.message, true);
    }
  }

  function limparFormulario() {
    setIdEdicao(null);
    setNome('');
    setDescricao('');
    setPreco('');
  }

  function excluirComida(id) {
    Alert.alert('Excluir comida', 'Deseja excluir esta comida?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            await fazerRequisicao(`${API_URL}/${id}`, { method: 'DELETE' });
            limparFormulario();
            setBuscaNome('');
            mostrarMensagem('Comida excluída');
            await listarComidas();
          } catch (erro) {
            mostrarMensagem(erro.message, true);
          }
        },
      },
    ]);
  }

  const cabecalhoLista = (
    <View>
      {/* Painel do Formulário */}
      <View style={styles.painel}>
        <Text style={styles.subtitulo}>
          {idEdicao ? 'Editar comida' : 'Nova comida'}
        </Text>

        <Text style={styles.label}>Nome</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite o nome"
          value={nome}
          onChangeText={setNome}
        />

        <Text style={styles.label}>Descrição</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite a descrição"
          value={descricao}
          onChangeText={setDescricao}
        />

        <Text style={styles.label}>Preço (opcional)</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 25.90"
          value={preco}
          onChangeText={setPreco}
          keyboardType="numeric"
        />

        <View style={styles.acoesFormulario}>
          <TouchableOpacity style={styles.botao} onPress={salvarComida}>
            <Text style={styles.textoBotao}>
              {idEdicao ? 'Salvar alterações' : 'Cadastrar'}
            </Text>
          </TouchableOpacity>

          {idEdicao && (
            <TouchableOpacity
              style={styles.botaoSecundario}
              onPress={limparFormulario}
            >
              <Text style={styles.textoBotaoSecundario}>Cancelar</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Painel de Busca por Nome */}
      <View style={styles.painel}>
        <Text style={styles.subtitulo}>Comidas cadastradas</Text>

        <View style={styles.linhaBusca}>
          <TextInput
            style={styles.inputBusca}
            placeholder="Buscar por nome"
            value={buscaNome}
            onChangeText={setBuscaNome}
          />
          <TouchableOpacity style={styles.botao} onPress={buscarComidaPorNome}>
            <Text style={styles.textoBotao}>Buscar</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.botaoSecundario}
            onPress={limparBusca}
          >
            <Text style={styles.textoBotaoSecundario}>Limpar</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Mensagem de status */}
      {mensagem.texto !== '' && (
        <Text
          style={[
            styles.mensagem,
            mensagem.erro && styles.mensagemErro,
          ]}
        >
          {mensagem.texto}
        </Text>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitulo}>Gerenciador de Comidas</Text>
        <Text style={styles.headerSubtitulo}>
          Cadastro, consulta, edição e exclusão
        </Text>
      </View>

      <FlatList
        data={comidas}
        keyExtractor={(item) => item._id}
        ListHeaderComponent={cabecalhoLista}
        ListEmptyComponent={
          carregando ? (
            <ActivityIndicator
              size="large"
              color="#1f5c45"
              style={{ marginTop: 20 }}
            />
          ) : null
        }
        keyboardShouldPersistTaps="handled"
        refreshing={carregando}
        onRefresh={listarComidas}
        contentContainerStyle={styles.listaConteudo}
        renderItem={({ item }) => (
          <View style={styles.comida}>
            <Text style={styles.comidaTitulo}>{item.nome}</Text>
            <Text style={styles.comidaTexto}>
              Descrição: {item.descricao}
            </Text>
            <Text style={styles.comidaTexto}>
              Preço:{' '}
              {item.preco != null ? `R$ ${item.preco}` : 'Não informada'}
            </Text>
            <Text style={styles.comidaId}>ID: {item._id}</Text>

            <View style={styles.acoesComida}>
              <TouchableOpacity
                style={styles.botaoEditar}
                onPress={() => carregarComidaParaEdicao(item._id)}
              >
                <Text style={styles.textoBotaoPequeno}>Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.botaoPerigo}
                onPress={() => excluirComida(item._id)}
              >
                <Text style={styles.textoBotaoPequeno}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}