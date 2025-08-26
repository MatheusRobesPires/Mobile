import React, { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";

export default function Calculadora() {
  const [trabalho, setTrabalho] = useState("");
  const [prova, setProva] = useState("");
  const [media, setMedia] = useState(null);

  const calcularMedia = () => {
    const t = trabalho !== "" ? parseFloat(trabalho) : 8;
    const p = prova !== "" ? parseFloat(prova) : 8;
    setMedia(((t+p)/2).toFixed(2));
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor:"#fff", padding:20 }}>
      <TextInput
        placeholder="Trabalho"
        value={trabalho}
        onChangeText={setTrabalho}
        keyboardType="numeric"
        style={{ height:50, width:"80%", borderWidth:1, marginBottom:15, padding:10 }}
      />
      <TextInput
        placeholder="Prova"
        value={prova}
        onChangeText={setProva}
        keyboardType="numeric"
        style={{ height:50, width:"80%", borderWidth:1, marginBottom:15, padding:10 }}
      />
      <View style={{ width:"80%", marginBottom:20 }}>
        <Button title="Calcular Média" onPress={calcularMedia} />
      </View>
      {media && <Text style={{ fontSize:20, fontWeight:"bold" }}>Média: {media}</Text>}
    </View>
  );
}
