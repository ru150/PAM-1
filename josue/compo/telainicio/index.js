import { View , Image, Text, TouchableOpacity, ScrollView } from 'react-native';
import logo from '../../assets/logo.jpg';
import estilos from '../estilos.js';

export default function TelaInicial(props) {
  return (
    <ScrollView contentContainerStyle={estilos.container}>
      <Image source={logo} style={estilos.imagem}/>
      
      <Text style={estilos.titulo}>FNAF Jogos Famosos</Text>
      
      <Text style={estilos.texto}>
        A extensa franquia Five Nights at Freddy's é conhecida mundialmente por sua extensa lista de jogos, livros e filmes.
      </Text>

      <TouchableOpacity style={estilos.botao} onPress={() => props.navigation.navigate("FNAF 1")}>
        <Text style={estilos.textoBotao}>FNAF 1</Text>
      </TouchableOpacity>

      <TouchableOpacity style={estilos.botao} onPress={() => props.navigation.navigate("FNAF Security Breach")}>
        <Text style={estilos.textoBotao}>FNAF Security Breach</Text>
      </TouchableOpacity>

      <TouchableOpacity style={estilos.botao} onPress={() => props.navigation.navigate("FNAF Into The Pit")}>
        <Text style={estilos.textoBotao}>FNAF Into the Pit</Text>
      </TouchableOpacity>

      <TouchableOpacity style={estilos.botao} onPress={() => props.navigation.navigate("FNAF Secret of the Mimic")}>
        <Text style={estilos.textoBotao}>FNAF Secret of the Mimic</Text>
      </TouchableOpacity>

      <TouchableOpacity style={estilos.botao} onPress={() => props.navigation.navigate("Biblioteca de Ícones")}>
        <Text style={estilos.textoBotao}>Biblioteca de Ícones</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}