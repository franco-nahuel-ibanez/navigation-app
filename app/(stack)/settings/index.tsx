import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Settings = () => {
  return (
    <SafeAreaView >
      <View className="mx-2.5">
        <Text className="text-4xl font-work-black text-primary">Settings</Text>
      </View>

    </SafeAreaView>
  )
}

export default Settings