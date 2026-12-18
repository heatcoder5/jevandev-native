import { Alert, Button, Text, View } from "react-native";

function HomeScreen() {
  const pressMe = () => {
    Alert.alert("Button Clicked");
  };

  return (
    <View>
      <Text>Hello Home Screen</Text>
      <Button title="Click Me" onPress={pressMe} />
    </View>
  );
}

export default HomeScreen;