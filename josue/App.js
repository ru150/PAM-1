import 'react-native-gesture-handler';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';

import telainicio from './compo/telainicio/index.js';
import pg1 from './compo/pg1/index.js';
import pg2 from './compo/pg2/index.js';
import pg3 from './compo/pg3/index.js';
import pg4 from './compo/pg4/index.js';
import pg5 from './compo/pg5/index.js';

const Stack = createStackNavigator();


export default function App() {
    return (
        <NavigationContainer>
      <Stack.Navigator screenOptions={{
          headerStyle: { backgroundColor: '#000000' },
          headerTintColor: '#dfdfdf',
        }}>
                <Stack.Screen name="Tela Inicial" component={telainicio} />
                <Stack.Screen name="FNAF 1" component={pg1} />
                <Stack.Screen name="FNAF Security Breach" component={pg2} />
                <Stack.Screen name="FNAF Into The Pit" component={pg3} />
                <Stack.Screen name="FNAF Secret of the Mimic" component={pg4} />
                <Stack.Screen name="Biblioteca de Ícones" component={pg5}/>
            </Stack.Navigator>
        </NavigationContainer>
    )
}