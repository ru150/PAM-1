import { StyleSheet } from 'react-native';

const estilos = StyleSheet.create({
  Entypo:{
    color: '#f3cdffff',
    alignItems: 'flex-end',
  },

  container: {
    backgroundColor: '#000000',
    alignItems: 'center',
    flexGrow: 1,
  },

  containerPagina: {
    flex: 1,
    backgroundColor: '#050505',
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  titulo: {
    color: '#8c00ffff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    textTransform: 'uppercase',
  },

  tituloJogoO: {
    color: '#9c5300ff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },

  tituloJogoSB: {
    color: '#00adccff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },

  tituloJogoIP: {
    color: '#ccad00ff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },

  tituloJogoSM: {
    color: '#ff7a2eff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },

  imagem: {
    padding: 0,
    width: 450,
    height: 250,
    marginBottom: 40,
  },

  texto: {
    color: '#ffffff',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 15,
    lineHeight: 22,
  },

  subtitulo: {
    color: '#aaaaaa',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 25,
  },

  descricaoJogo: {
    color: '#dddddd',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    margin:'100',
  },

  botao: {
    backgroundColor: '#220036ff',
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 5,
    width: '90%',
    alignItems: 'center',
    marginBottom: 12,
  },

  textoBotao: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  icons:{
    display: 'inline',
  }
});

export default estilos;