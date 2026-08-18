import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

type Props = {
  nome: string;
  telefone: string;
  email: string;
  foto: string;
}

export default function CardContato({ nome, telefone, email, foto }: Props) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: foto }} style={styles.foto} />
      <View style={styles.info}>
        <Text style={styles.nome}>{nome}</Text>
        <Text style={styles.detalhe}>{telefone}</Text>
        <Text style={styles.detalhe}>{email}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    elevation: 4, // Sombra para Android
  
    shadowColor: '#ee0f0ff5', // Sombra para iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  foto: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: 16,
  },
  info: {
    flex: 1,
    justifyContent: 'center',
  },
  nome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  detalhe: {
    fontSize: 14,
    color: '#666666',
    marginTop: 2,
  },
});