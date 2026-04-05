import { useState } from "react";
import { View, Text, StyleSheet, Button, Alert, Image } from "react-native";
import { Picker } from "@react-native-picker/picker";

export default function Index() {
  const [produto, setProduto] = useState<string>("Hambúrguer");
  const [bebida, setBebida] = useState<string>("Refrigerante");

  const precosProdutos: any = {
    "Hambúrguer": 15,
    "Pizza": 20,
    "Hot Dog": 10,
  };

  const precosBebidas: any = {
    "Refrigerante": 5,
    "Suco": 6,
    "Água": 3,
  };

  const total =
    precosProdutos[produto] + precosBebidas[bebida];

  function confirmarPedido() {
    Alert.alert(
      "Pedido Confirmado",
      `Pedido: ${produto} + ${bebida}\nTotal: R$ ${total}`
    );
  }

  function imagemProduto() {
    switch (produto) {
      case "Hambúrguer":
      return "https://img.icons8.com/color/96/hamburger.png";
    case "Pizza":
      return "https://img.icons8.com/color/96/pizza.png";
    case "Hot Dog":
      return "https://img.icons8.com/color/96/hot-dog.png";
    }
  }

  function imagemBebida() {
    switch (bebida) {
      case "Refrigerante":
      return "https://img.icons8.com/color/96/soda-can.png";
    case "Suco":
      return "https://img.icons8.com/color/96/orange-juice.png";
    case "Água":
      return "https://img.icons8.com/color/96/bottle-of-water.png";
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🍔 Faça seu pedido</Text>

      {/* PRODUTO */}
      <Text style={styles.label}>Escolha o produto:</Text>
      <Picker
        selectedValue={produto}
        onValueChange={(itemValue) => setProduto(itemValue)}
      >
        <Picker.Item label="Hambúrguer" value="Hambúrguer" />
        <Picker.Item label="Pizza" value="Pizza" />
        <Picker.Item label="Hot Dog" value="Hot Dog" />
      </Picker>

      <Image source={{ uri: imagemProduto() }} style={styles.img} />

      {/* BEBIDA */}
      <Text style={styles.label}>Escolha a bebida:</Text>
      <Picker
        selectedValue={bebida}
        onValueChange={(itemValue) => setBebida(itemValue)}
      >
        <Picker.Item label="Refrigerante" value="Refrigerante" />
        <Picker.Item label="Suco" value="Suco" />
        <Picker.Item label="Água" value="Água" />
      </Picker>

      <Image source={{ uri: imagemBebida() }} style={styles.img} />

      {/* RESULTADO */}
      <Text style={styles.resultado}>
        Pedido: {produto} + {bebida}
      </Text>

      <Text style={styles.total}>
        Total: R$ {total}
      </Text>

      <Button title="Confirmar Pedido" onPress={confirmarPedido} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#000",
  },
  label: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: "500",
  },
  resultado: {
    fontSize: 18,
    marginTop: 20,
  },
  total: {
    fontSize: 22,
    fontWeight: "bold",
    color: "green",
    marginVertical: 10,
  },
  img: {
    width: 80,
    height: 80,
    alignSelf: "center",
    marginVertical: 10,
  },
});