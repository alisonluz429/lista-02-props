import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Tarefa from '../../components/tarefas'; // Ajuste o caminho se necessário

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Minhas Tarefas</Text>

      <Tarefa texto="Estudar React Native" concluida={true } />
      <Tarefa texto="Fazer lista de exercícios" concluida={true} />
      <Tarefa texto="Enviar trabalho" concluida={true} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333333',
  },
});