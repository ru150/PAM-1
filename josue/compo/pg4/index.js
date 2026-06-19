import { View, Text, Image, TouchableOpacity } from 'react-native';
import Entypo from '@expo/vector-icons/Entypo';
import estilos from '../estilos.js';
import SM from '../../assets/SM.jpg';

export default function pg4(props) {
  return (
    <View style={estilos.containerPagina}>
      <Image source={SM} style={estilos.imagem}/>
      <Text style={estilos.tituloJogoSM}>FNAF: Secret of the Mimic</Text>
      <Text style={estilos.descricaoJogo}>
        Explorando as origens do mal de uma perspectiva completamente nova, este título investiga os mistérios por trás do "Mimic", a inteligência artificial enigmática que moldou os acontecimentos recentes da lore da franquia.
      </Text>

      <TouchableOpacity onPress={() => props.navigation.navigate("Tela Inicial")}>
        <Entypo name="home" size={24} color="#f3cdffff" />
      </TouchableOpacity>
    </View>
  );
}