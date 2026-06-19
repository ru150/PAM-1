import { View, Text, Image, TouchableOpacity } from 'react-native';
import Entypo from '@expo/vector-icons/Entypo';
import estilos from '../estilos.js';
import SB from '../../assets/SB.jpg';

export default function pg2(props) {
  return (
    <View style={estilos.containerPagina}>
      <Image source={SB} style={estilos.imagem}/>
      <Text style={estilos.tituloJogoSB}>FNAF: Security Breach</Text>
      <Text style={estilos.descricaoJogo}>
        Um passo gigante na franquia com jogabilidade livre (free-roam). Você joga como Gregory, um garoto preso no gigantesco Mega Pizzaplex da Freddy Fazbear, contando com a ajuda do próprio Glamrock Freddy para escapar dos outros animatrônicos.
      </Text>

      <TouchableOpacity onPress={() => props.navigation.navigate("Tela Inicial")}>
        <Entypo name="home" size={24} color="#f3cdffff" />
      </TouchableOpacity>
    </View>
  );
}