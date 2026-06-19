import { View , Image, Text, TouchableOpacity, ScrollView } from 'react-native';
import Entypo from '@expo/vector-icons/Entypo';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import logo from '../../assets/img.jpg';
import estilos from '../estilos.js';

export default function TelaInicial(props) {
  return (
    <ScrollView contentContainerStyle={estilos.container}>
      <Image source={logo} style={estilos.imagem}/>
      
      <Text style={estilos.titulo}>Biblioteca de Ícones</Text>
      
      <TouchableOpacity style={estilos.botao}>
        <View style={estilos.icons}><FontAwesome5 name="star" size={15} color="#00bfe0dc" margin='15' /><FontAwesome5 name="theater-masks" size={15} color="grey" margin='15'/><FontAwesome5 name="redhat" size={15} color="#9c5300ff" margin='15'/><MaterialCommunityIcons name="rabbit-variant" size={15} color="yellow" margin='15'/></View>
      </TouchableOpacity>

      <TouchableOpacity style={estilos.botao}>
        <View style={estilos.icons}><FontAwesome5 name="star" size={30} color="#00bfe0dc" margin='15'/><FontAwesome5 name="theater-masks" size={30} color="grey" margin='15'/><FontAwesome5 name="redhat" size={30} color="#9c5300ff" margin='15'/><MaterialCommunityIcons name="rabbit-variant" size={30} color="yellow" margin='15'/></View>
      </TouchableOpacity>

      <TouchableOpacity style={estilos.botao}>
        <View style={estilos.icons}><FontAwesome5 name="star" size={50} color="#00bfe0dc" margin='15'/><FontAwesome5 name="theater-masks" size={50} color="grey" margin='15'/><FontAwesome5 name="redhat" size={50} color="#9c5300ff" margin='15'/><MaterialCommunityIcons name="rabbit-variant" size={50} color="yellow" margin='15'/></View>
        </TouchableOpacity>

      <TouchableOpacity style={estilos.botao}>
        <View style={estilos.icons}><FontAwesome5 name="star" size={70} color="#00bfe0dc" margin='15'/><FontAwesome5 name="theater-masks" size={70} color="grey" margin='15'/><FontAwesome5 name="redhat" size={70} color="#9c5300ff" margin='15'/><MaterialCommunityIcons name="rabbit-variant" size={70} color="yellow" margin='15'/></View>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => props.navigation.navigate("Tela Inicial")}>
        <Entypo name="home" size={24} color="#f3cdffff" />
      </TouchableOpacity>
    </ScrollView>
  );
}