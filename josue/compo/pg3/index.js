import { View, Text, Image, TouchableOpacity } from 'react-native';
import Entypo from '@expo/vector-icons/Entypo';
import estilos from '../estilos.js';
import IP from '../../assets/IP.jpg';

export default function pg3(props) {
  return (
    <View style={estilos.containerPagina}>
      <Image source={IP} style={estilos.imagem}/>
      <Text style={estilos.tituloJogoIP}>FNAF: Into the Pit</Text>
      <Text style={estilos.descricaoJogo}>
        Baseado nos contos de "Fazbear Frights", este jogo traz um estilo de arte em pixel art impressionante de aventura em 2D. Acompanhe Oswald em uma viagem no tempo através de uma piscina de bolinhas que esconde segredos aterrorizantes.
      </Text>

      <TouchableOpacity onPress={() => props.navigation.navigate("Tela Inicial")}>
        <Entypo name="home" size={24} color="#f3cdffff" />
      </TouchableOpacity>
    </View>
  );
}