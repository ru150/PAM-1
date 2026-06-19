import { View, Text, Image, TouchableOpacity } from 'react-native';
import Entypo from '@expo/vector-icons/Entypo';
import estilos from '../estilos.js';
import FNAF from '../../assets/FNAF.jpg';

export default function pg1(props) {
  return (
    <View style={estilos.containerPagina}>
      <Image source={FNAF} style={estilos.imagem}/>
      <Text style={estilos.tituloJogoO}>Five Nights at Freddy's</Text>
      <Text style={estilos.descricaoJogo}>
        Onde tudo começou. Você é um guarda noturno na Pizzaria Freddy Fazbear e precisa sobreviver da meia-noite às 6 da manhã controlando portas e câmeras com energia limitada, enquanto Freddy, Bonnie, Chica e Foxy tentam te pegar.
      </Text>

      <TouchableOpacity onPress={() => props.navigation.navigate("Tela Inicial")}>
        <Entypo name="home" size={24} color="#f3cdffff" />
      </TouchableOpacity>
    </View>
  );
}