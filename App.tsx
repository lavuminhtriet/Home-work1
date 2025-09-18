import * as React from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

type RootStackParamList = {
  Home: undefined;
  Login: undefined;
  Register: undefined;
  Profile: { type: string };
};

const Stack = createStackNavigator<RootStackParamList>();

function HomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <View style={styles.button}>
        <Button title="Login" color="#1E1E9C" onPress={() => navigation.navigate('Login')} />
      </View>
      <View style={styles.button}>
        <Button title="Register" color="#1E1E9C" onPress={() => navigation.navigate('Register')} />
      </View>
    </View>
  );
}

function LoginScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Email</Text>
      <TextInput placeholder="Enter your email address" style={styles.input} />
      <Text style={styles.label}>Password</Text>
      <TextInput placeholder="Enter your password" secureTextEntry style={styles.input} />
      <View style={styles.button}>
        <Button
          title="Sign in"
          color="#1E1E9C"
          onPress={() => navigation.navigate('Profile', { type: 'login' })}
        />
      </View>
    </View>
  );
}

function RegisterScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Email</Text>
      <TextInput placeholder="Enter your email address" style={styles.input} />
      <Text style={styles.label}>Password</Text>
      <TextInput placeholder="Enter your password" secureTextEntry style={styles.input} />
      <Text style={styles.label}>Confirm Password</Text>
      <TextInput placeholder="Enter your password again" secureTextEntry style={styles.input} />
      <View style={styles.button}>
        <Button
          title="Sign up"
          color="#1E1E9C"
          onPress={() => navigation.navigate('Profile', { type: 'register' })}
        />
      </View>
    </View>
  );
}

function ProfileScreen({ route }: any) {
  const { type } = route.params;
  return (
    <View style={styles.container}>
      <Text style={styles.message}>
        {type === 'login'
          ? 'Successfully logged in'
          : 'Successfully registered and logged in'}
      </Text>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  button: {
    marginVertical: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: 'purple',
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
  },
  label: {
    color: 'purple',
    marginBottom: 5,
  },
  message: {
    fontSize: 18,
    textAlign: 'center',
  },
});
