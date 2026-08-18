import { Background } from '@react-navigation/elements';
import { setStatusBarBackgroundColor } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, View, Text } from "react-native";

type Props = {
    tipo: 'sucesso' | 'erro' | 'aviso';
    mensagem: string;
};

export default function Alerta({ tipo, mensagem }: Props) {
    let cor = 'green';
    if (tipo === 'erro') {
        cor = 'red';
    } else {
        cor = 'yellow';
    }

    return (

        <View style={{backgroundColor: cor}}>   
            <Text>{mensagem}</Text>
        </View>

    )
}