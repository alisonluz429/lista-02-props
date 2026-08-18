import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Props = {
  texto: string;
  concluida: boolean;
}

export default function Tarefa({ texto, concluida }: Props) {
  return (
    <View style={styles.container}>
    
      <Ionicons
        name={concluida ? 'checkbox' : 'square-outline'}
        size={24}
        color={concluida ? '#2e7d32' : '#757575'} // Verde preenchido (#2e7d32) ou cinza para o outline
      />

   
      <Text style={[styles.texto, concluida ? styles.textoConcluido : styles.textoPendente]}> {texto} </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 8,
    marginVertical: 6,
    elevation: 2, // Sombra  no Android
    shadowColor: '#ee0f0ff5', // Sombra para iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  texto: {
    fontSize: 16,
    marginLeft: 12,
  },
  textoConcluido: {
    textDecorationLine: 'line-through',
    color: '#808080', 
  },
  textoPendente: {
    textDecorationLine: 'none',
    color: '#000000', 
  },
});