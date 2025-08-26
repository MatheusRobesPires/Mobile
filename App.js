import React, { useState } from "react";
import { View, Image, Pressable } from "react-native";
import Biscoito from "./Telas/Biscoito";
import Calculadora from "./Telas/Calculadora";

export default function App() {
  const [tela, setTela] = useState("calculadora");

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      
    
      <View style={{ flex: 1 }}>
        {tela === "biscoito" && <Biscoito />}
        {tela === "calculadora" && <Calculadora />}
      </View>

     
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-around",
          paddingVertical: 20,
          borderTopWidth: 1,
          borderColor: "#ccc",
        }}
      >
        <Pressable onPress={() => setTela("biscoito")}>
          <Image
            source={require("./assets/biscoito.png")}
            style={{ width: 80, height: 80 }}
          />
        </Pressable>

        <Pressable onPress={() => setTela("calculadora")}>
          <Image
            source={require("./assets/calculadora.png")}
            style={{ width: 80, height: 80 }}
          />
        </Pressable>
      </View>
    </View>
  );
}
